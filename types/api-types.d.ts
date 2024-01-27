interface IUser {
  id: number;
  login: string;
  password: string;
}

interface ITag {
  id: number;
  name: string;
}

interface IImage {
  id: number;
  image: ArrayBuffer; // ArrayBuffer?
}

interface INewsImage extends IImage {
  newsID: number;
}

interface IProjectImage extends IImage {
  projectID: number;
}

interface INews {
  id: number;
  title: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
  imageIDs: number[];
  tags: ITag[];
}

interface IProject {
  id: number;
  title: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
  showcaseImageID: number;
  imageIDs: number[];
}

interface IResponseStatusCode {
  status: number;
  message: string;
}

interface IGetAllNewsRequest {}
interface IGetAllNewsResponse extends IResponseStatusCode {
  news: INews[];
}

// requests/responses
