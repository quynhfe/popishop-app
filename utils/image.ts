export const getImageSource = (imageName: string | number | null | undefined) => {
  if (!imageName) return null;

  if (typeof imageName === 'number') {
    return imageName;
  }

  if (typeof imageName === 'string') {
    if (imageName.startsWith('file://') || imageName.startsWith('http')) {
      return { uri: imageName };
    }

    switch (imageName) {
      case 'CanonIXY.jpg':
        return require('../assets/CanonIXY.jpg');
      case 'CanonIXY620F.jpg':
        return require('../assets/CanonIXY620F.jpg');
      case 'CanonPowershot.jpg':
        return require('../assets/CanonPowershot.jpg');
      case 'CasioExilim.jpg':
        return require('../assets/CasioExilim.jpg');
      case 'NikonCoolpixA100.jpg':
        return require('../assets/NikonCoolpixA100.jpg');
      case 'PanasonicLumix.jpg':
        return require('../assets/PanasonicLumix.jpg');
      case 'fujifilm.png':
        return require('../assets/fujifilm.png');
      default:
        return null;
    }
  }

  return null;
};
