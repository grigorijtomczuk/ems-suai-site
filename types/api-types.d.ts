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
  image: Blob;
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

interface IGetAllUsersRequest {}
interface IGetAllUsersResponse extends IResponseStatusCode {
  users: IUser[];
}

interface IGetAllTagsRequest {}
interface IGetAllTagsResponse extends IResponseStatusCode {
  tags: ITag[];
}

interface IGetAllImagesRequest {}
interface IGetAllImagesResponse extends IResponseStatusCode {
  images: IImage[];
}

interface IGetAllNewsRequest {}
interface IGetAllNewsResponse extends IResponseStatusCode {
  news: INews[];
}

interface IGetAllProjectsRequest {}
interface IGetAllProjectsResponse extends IResponseStatusCode {
  projects: IProject[];
}

// TODO: requests/responses
