const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
   
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY
});


async function uploadFile(buffer){
    const base64File = buffer.toString("base64");

    const result = await imagekit.files.upload({
        file: base64File,
        fileName: "image.png"
    });

    return result;
}

module.exports = uploadFile;