(() => {
  function photoView(image, { read, paint, failed }) {
    let version = 0;
    let displayedUrl = null;
    let displayedPhoto = null;
    let pending = false;

    function release(node, url) {
      node.onerror = null;
      node.removeAttribute('src');
      if (url) URL.revokeObjectURL(url);
    }

    function clear() {
      version++;
      pending = false;
      release(image, displayedUrl);
      displayedUrl = null;
      displayedPhoto = null;
    }

    async function show(entry, { reload = false } = {}) {
      const request = ++version;
      pending = true;
      try {
        for (let attempt = 0; attempt < 2; attempt++) {
          let next, url;
          try {
            if (reload || attempt) entry = await read();
            if (request !== version) return;
            if (!entry?.photo) {
              clear();
              paint(image, entry);
              return;
            }
            if (!reload && !attempt && displayedPhoto === entry.photo && image.naturalWidth) {
              paint(image, entry);
              return;
            }

            // Decode the actual element that will be displayed. Keep the old
            // element and its URL alive until the replacement is ready.
            next = new Image();
            for (const attr of image.attributes) {
              if (!['src', 'loading'].includes(attr.name)) next.setAttribute(attr.name, attr.value);
            }
            url = URL.createObjectURL(entry.photo);
            await new Promise((resolve, reject) => {
              next.onload = resolve;
              next.onerror = reject;
              next.src = url;
            });
            if (typeof next.decode === 'function') await next.decode();
            if (!next.naturalWidth || !next.naturalHeight) throw new Error('圖片無法解碼');
            if (request !== version) return;

            next.onload = null;
            next.onerror = () => {
              if (image === next && !pending) show(null, { reload: true });
            };
            const previous = image;
            const previousUrl = displayedUrl;
            previous.replaceWith(next);
            image = next;
            displayedUrl = url;
            displayedPhoto = entry.photo;
            url = null;
            release(previous, previousUrl);
            paint(image, entry);
            return;
          } catch (error) {
            if (request !== version) return;
            if (attempt) failed(error);
          } finally {
            if (url) {
              next.onload = null;
              release(next, url);
            }
          }
        }
      } finally {
        if (request === version) pending = false;
      }
    }
    return { show, clear, get image() { return image; } };
  }

  window.mazuPhotoView = Object.freeze({ create: photoView });
})();
