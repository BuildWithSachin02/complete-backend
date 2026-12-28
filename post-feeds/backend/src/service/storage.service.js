
require("dotenv").config()
const ImageKit = require("imagekit")

const imgkit = new ImageKit({
    privateKey: process.env.PRIVATE_KEY_IMGKIT,
    publicKey: process.env.PUBLIC_KEY_IMGKIT,
    urlEndpoint: process.env.URL_endpoint
})

async function uploadFiles(buffer) {

    const result = await imgkit.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })

    return result
}

module.exports = uploadFiles
