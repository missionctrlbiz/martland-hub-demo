// PWA Icon Generator Script for Martland Hub
// Run: node scripts/generate-icons.js

const fs = require('fs');
const path = require('path');

console.log('🎨 Martland Hub PWA Icon Generator\n');

// Check if sharp is installed
let sharp;
try {
    sharp = require('sharp');
    console.log('✓ Sharp library found');
} catch (error) {
    console.log('⚠️  Sharp library not found. Install it with: npm install --save-dev sharp\n');
    console.log('📝 Manual Instructions:');
    console.log('1. Open http://localhost:3000/icon-generator.html in your browser');
    console.log('2. The favicon will auto-load');
    console.log('3. Click "Download All Icons" button');
    console.log('4. Place downloaded icons in the /public directory\n');
    console.log('Required icons:');
    console.log('  - icon-192.png (192x192)');
    console.log('  - icon-512.png (512x512)');
    console.log('  - apple-icon.png (180x180)\n');
    process.exit(0);
}

const inputPath = path.join(__dirname, '../public/images/favicon.png');
const outputDir = path.join(__dirname, '../public');

// Icon sizes to generate
const icons = [
    { name: 'icon-192.png', size: 192 },
    { name: 'icon-512.png', size: 512 },
    { name: 'apple-icon.png', size: 180 },
];

async function generateIcons() {
    console.log(`📁 Source: ${inputPath}\n`);

    for (const icon of icons) {
        try {
            const outputPath = path.join(outputDir, icon.name);

            await sharp(inputPath)
                .resize(icon.size, icon.size, {
                    fit: 'contain',
                    background: { r: 0, g: 31, b: 63, alpha: 1 } // #001F3F
                })
                .png()
                .toFile(outputPath);

            console.log(`✓ Generated: ${icon.name} (${icon.size}x${icon.size})`);
        } catch (error) {
            console.error(`✗ Failed to generate ${icon.name}:`, error.message);
        }
    }

    console.log('\n✅ Icon generation complete!');
    console.log('\n📱 Next steps:');
    console.log('1. Verify icons in /public directory');
    console.log('2. Test PWA installation on mobile device');
    console.log('3. Run: npm run build && npm start\n');
}

// Check if input file exists
if (!fs.existsSync(inputPath)) {
    console.error(`❌ Error: Favicon not found at ${inputPath}`);
    console.log('Please ensure /public/images/favicon.png exists\n');
    process.exit(1);
}

generateIcons().catch(console.error);
