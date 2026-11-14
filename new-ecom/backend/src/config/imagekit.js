require('dotenv').config()

// fileBuffer: Multer se aane wali image.
//fileName: Image ka naam.
//ImageKit: Cloud storage service se connection.
//client.files.upload(): ImageKit par image upload.
// response: ImageKit ka upload result, jisme image URL milega.
const imageKit = async (fileBuffer, fileName) => {

    //iss line me hmne dynamic import use kiya h 
    //aur issme hmen jo package install kiya hua boh uska hmen naam yeh rkha h ImageKit
    //aur yeh tofile yeh important h 
    //tofile = Iska kaam hai tumhare image Buffer ko upload ke liye suitable file object mein convert karna.
    /*
    Ek example:

Tumhare paas image ka Buffer hai:
fileBuffer

Aur tumhare paas image ka naam hai:
"mobile.jpg"

Ab toFile() dono ko use karke upload ke liye file prepare karega:
await toFile(fileBuffer, fileName)

Ek aur baat: Tum CommonJS (require) use kar rahe ho, lekin ImageKit package ko dynamic import() se load kar rahe ho. Isse tum CommonJS project mein bhi is package ko use kar sakte ho.
     */
    const { default: ImageKit, toFile } = await import('@imagekit/nodejs')
    const client = new imageKit({ //issline ka imporatance yeh h ki imgkit ko kese pta chlega ki mujhe kaha img ko upload krnaa aur konse account me isliye hum isse hmra privatekey de rheh 
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY
    })//sidha sidha mtlb yeh ki hum issme bta rhe h ki yeh account handle pe tumhe img ko aupload krrna h tumhe 

    //yeh main important line h yehi pe upload request start hoti h issme 

    const response = await client.files.upload({
        file: await toFile(fileBuffer, fileName),
        fileName: fileName,
        folder: '/products'
    })
    return response

}
module.exports = imageKit