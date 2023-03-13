import { S3 } from 'aws-sdk';
import express from 'express';
import fs from 'fs';
import multer from 'multer';

const app = express();

const s3 = new S3({
  endpoint: 'http://minioapi.wereact.co',
  accessKeyId: 'skander',
  secretAccessKey: 'skanderwereact',
  s3ForcePathStyle: true,
  signatureVersion: 'v4',
});

//app.use(multer().none());
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/');
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//     cb(null, file.fieldname + '-' + uniqueSuffix);
//   },
// });
// const upload = multer({ storage: storage });
const upload = multer({ dest: 'uploads/' });

app.post('/uploadfile', upload.single('file'), function (req, res, next) {
  const fileStream = fs.createReadStream(String(req.file?.path));
  const params = {
    Bucket: 'test-becklik',
    Key: String(req.file?.filename),
    Body: fileStream,
  };

  s3.upload(params, (error: any, data: any) => {
    if (error) {
      console.error(error);
    } else {
      console.log(`File uploaded to S3: ${data.Location}`);
    }
  });
  res.sendStatus(200);
});

app.get('/', (req, res) => {
  res
    .status(200)
    .json({ success: true, message: 'Upload S3 Service is ready' });
});

app.get('*', (req, res) => {
  res.status(404).send('Resource Not Found');
});

app.listen(4200, () => {
  console.log(
    `Server is listening on port 4200 \nYou can access via http://localhost:4200/`,
  );
});
