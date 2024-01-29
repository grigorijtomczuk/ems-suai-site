interface IUser {
  id: number;
  login: string;
  password: string;
}

interface ITag {
  id: number;
  name: string;
  news: INews[];
}

interface IImage {
  id: number;
  image: Buffer;
  news?: INews[];
  projects?: IProject[];
}

interface INews {
  id: number;
  title: string;
  text: string;
  tags: ITag[];
  images: IImage[];
  createdAt: Date;
  updatedAt?: Date;
}

interface IProject {
  id: number;
  title: string;
  text: string;
  showcaseImage?: IImage;
  images: IImage[];
  createdAt: Date;
  updatedAt?: Date;
}

// setResponseStatus(event, <code>)?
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

interface IGetUserByIdRequest {
  id: number;
}
interface IGetUserByLoginRequest {
  login: string;
}
interface IGetUserResponse extends IResponseStatusCode {
  user: IUser;
}

interface IGetTagByIdRequest {
  id: number;
}
interface IGetTagByNameRequest {
  name: string;
}
interface IGetTagResponse extends IResponseStatusCode {
  tag: ITag;
}

interface IGetImageByIdRequest {
  id: number;
}
interface IGetImageResponse extends IResponseStatusCode {
  image: IImage;
}

interface IGetNewsByIdRequest {
  id: number;
}
interface IGetNewsByTitleRequest {
  title: string;
}
interface IGetNewsResponse extends IResponseStatusCode {
  news: INews;
}

interface IGetProjectByIdRequest {
  id: number;
}
interface IGetProjectByTitleRequest {
  title: string;
}
interface IGetProjectResponse extends IResponseStatusCode {
  project: IProject;
}

// TODO: create update delete requests/responses
