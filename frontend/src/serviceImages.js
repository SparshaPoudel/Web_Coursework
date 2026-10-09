const photos = {"hair":"service-1754317412016-433951792.jpg","facial":"service-1754317454109-202406457.jpg","nails":"service-1754317500165-666346069.jpg","spa":"service-1754317538391-779781982.jpg","aging":"service-1754317598661-854194965.jpeg","lashes":"service-1754317644343-535386631.webp","mask":"service-1754317695964-880840146.webp","brows":"service-1754317739571-439132940.webp","makeup":"service-1754317787115-32108140.jpg","curls":"service-1754317934297-273095160.jpg","threading":"service-1754318009757-319813503.webp","bridal":"service-1754318056426-70480230.webp","cleanup":"service-1754318096074-935860952.webp"};
export function serviceFallback(service) {
  const name = (service.name + ' ' + (service.category || '')).toLowerCase();
  let key = 'cleanup';
  if (/hair|cut|keratin|scalp/.test(name)) key = /spa|treatment/.test(name) ? 'spa' : /perm|curl/.test(name) ? 'curls' : 'hair';
  else if (/makeup/.test(name)) key = /bridal/.test(name) ? 'bridal' : 'makeup';
  else if (/nail|manicure|pedicure/.test(name)) key = 'nails';
  else if (/lash/.test(name)) key = 'lashes';
  else if (/thread|wax/.test(name)) key = 'threading';
  else if (/brow/.test(name)) key = 'brows';
  else if (/aging|derma/.test(name)) key = 'aging';
  else if (/facial|skin|peel/.test(name)) key = /hydr|mask/.test(name) ? 'mask' : 'facial';
  return '/images/services/' + photos[key];
}
export function serviceImage(service) {
  if (!service.image) return serviceFallback(service);
  if (service.image.startsWith('/') || service.image.startsWith('http')) return service.image;
  return '/uploads/' + service.image;
}
export function recoverServiceImage(event, service) {
  const fallback = serviceFallback(service);
  if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback;
}
