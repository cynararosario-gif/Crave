export const buildPlatformSearchUrl = (platform, items = []) => {
  const query = encodeURIComponent(items.map((item) => item.name).join(', '));

  switch (platform) {
    case 'Blinkit':
      return `https://blinkit.com/s/?q=${query}`;
    case 'Zepto':
      return `https://www.zepto.com/search?query=${query}`;
    case 'BigBasket':
      return `https://www.bigbasket.com/ps/?q=${query}`;
    default:
      return '#';
  }
};
