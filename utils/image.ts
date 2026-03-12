export const getImageSource = (imageUrl: string | number) => {
    if (typeof imageUrl === 'number') {
        return imageUrl;
    }
    return { uri: imageUrl };
};