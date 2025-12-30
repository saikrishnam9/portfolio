const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, 'src/images/Slogo.png');
const outputPath = path.join(__dirname, 'src/app/icon.png');

async function createCircularFavicon() {
    const size = 512;
    const radius = size / 2;

    // Create a circular mask
    const circleMask = Buffer.from(
        `<svg width="${size}" height="${size}">
      <circle cx="${radius}" cy="${radius}" r="${radius}" fill="white"/>
    </svg>`
    );

    await sharp(inputPath)
        .resize(size, size, { fit: 'cover' })
        .composite([{
            input: circleMask,
            blend: 'dest-in'
        }])
        .png()
        .toFile(outputPath);

    console.log('Circular favicon created successfully!');
}

createCircularFavicon().catch(console.error);
