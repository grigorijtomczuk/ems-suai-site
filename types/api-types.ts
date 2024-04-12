import { StatusCode } from "status-code-enum";

// readonly?

export interface IUser {
  id: number;
  login: string;
  password: string;
}

export interface ITag {
  id: number;
  name: string;
}

export interface IImage {
  id: number;
  image: Buffer;
}

export interface INews {
  id: number;
  title: string;
  text: string;
  tags: ITag[];
  imageIds: number[];
  createdAt: string;
  updatedAt: string | null;
}

export interface IProject {
  id: number;
  title: string;
  text: string;
  isOnShowcase: boolean;
  showcaseImageId: number | null;
  imageIds: number[];
  createdAt: string;
  updatedAt: string | null;
}

interface IResponseStatusCode {
  status: StatusCode;
  message: keyof typeof StatusCode;
}

// ---- Get ----

export interface IGetAllUsersRequest {}
export interface IGetAllUsersResponse extends IResponseStatusCode {
  data: IUser[];
}

export interface IGetAllTagsRequest {}
export interface IGetAllTagsResponse extends IResponseStatusCode {
  tags: ITag[];
}

export interface IGetAllImagesRequest {}
export interface IGetAllImagesResponse extends IResponseStatusCode {
  max_page: number | null;
  data: IImage[];
}

export interface IGetAllNewsRequest {}
export interface IGetAllNewsResponse extends IResponseStatusCode {
  max_page: number | null;
  data: INews[];
}

export interface IGetAllProjectsRequest {}
export interface IGetAllProjectsResponse extends IResponseStatusCode {
  max_page: number | null;
  data: IProject[];
}

export interface IGetUserByIdRequest {
  id: number;
}
export interface IGetUserByLoginRequest {
  login: string;
}
export interface IGetUserResponse extends IResponseStatusCode {
  data: IUser;
}

export interface IGetTagByIdRequest {
  id: number;
}
export interface IGetTagByNameRequest {
  name: string;
}
export interface IGetTagResponse extends IResponseStatusCode {
  tag: ITag;
}

export interface IGetImageByIdRequest {
  id: number;
}
export interface IGetImageResponse extends IResponseStatusCode {
  image: IImage;
}

export interface IGetNewsByIdRequest {
  id: number;
}
export interface IGetNewsByTitleRequest {
  title: string;
}
export interface IGetNewsResponse extends IResponseStatusCode {
  data: INews;
}

export interface IGetProjectByIdRequest {
  id: number;
}
export interface IGetProjectByTitleRequest {
  title: string;
}
export interface IGetProjectResponse extends IResponseStatusCode {
  data: IProject;
}

// -------------

// ---- Create ----

export interface ICreateUserRequest {
  login: string;
  password: string;
}
export interface ICreateUserResponse extends IResponseStatusCode {
  user: IUser;
}

export interface ICreateTagRequest {
  name: string;
}
export interface ICreateTagResponse extends IResponseStatusCode {
  tag: ITag;
}

export interface ICreateImageRequest {
  image: Buffer;
}
export interface ICreateImageResponse extends IResponseStatusCode {
  image: IImage;
}

export interface ICreateNewsRequest {
  title: string;
  text: string;
  tagIds: number[];
  imageIds: number[];
}
export interface ICreateNewsResponse extends IResponseStatusCode {
  news: INews;
}

export interface ICreateProjectRequest {
  title: string;
  text: string;
  showcaseImageId: null;
  imageIds: number[];
}
export interface ICreateProjectResponse extends IResponseStatusCode {
  project: IProject;
}

// ----------------

// ---- Update ----

export interface IUpdateUserByIdRequest {
  id: number;
  data: {
    login: string | null;
    password: string | null;
  };
}
export interface IUpdateUserByIdResponse extends IResponseStatusCode {
  user: IUser;
}

export interface IUpdateTagByIdRequest {
  id: number;
  data: { name: string };
}
export interface IUpdateTagByIdResponse extends IResponseStatusCode {
  tag: ITag;
}

export interface IUpdateImageByIdRequest {
  id: number;
  data: { image: Buffer };
}
export interface IUpdateImageByIdResponse extends IResponseStatusCode {
  image: IImage;
}

export interface IUpdateNewsByIdRequest {
  id: number;
  data: {
    title: string | null;
    text: string | null;
    tagIds: number[];
    imageIds: number[];
  };
}
export interface IUpdateNewsByIdResponse extends IResponseStatusCode {
  news: INews;
}

export interface IUpdateProjectByIdRequest {
  id: number;
  data: {
    title: string | null;
    text: string | null;
    isOnShowcase: boolean | null;
    showcaseImageId: number | null;
    imageIds: number[];
  };
}
export interface IUpdateProjectByIdResponse extends IResponseStatusCode {
  project: IProject;
}

// ----------------

// ---- Delete ----

export interface IDeleteUserByIdRequest {
  id: number;
}
export interface IDeleteUserByLoginRequest {
  login: string;
}
export interface IDeleteUserResponse extends IResponseStatusCode {
  user: IUser;
}

export interface IDeleteTagByIdRequest {
  id: number;
}
export interface IDeleteTagByNameRequest {
  name: string;
}
export interface IDeleteTagResponse extends IResponseStatusCode {
  tag: ITag;
}

export interface IDeleteImageByIdRequest {
  id: number;
}
export interface IDeleteImageResponse extends IResponseStatusCode {
  image: IImage;
}

export interface IDeleteNewsByIdRequest {
  id: number;
}
export interface IDeleteNewsByTitleRequest {
  title: string;
}
export interface IDeleteNewsResponse extends IResponseStatusCode {
  news: INews;
}

export interface IDeleteProjectByIdRequest {
  id: number;
}
export interface IDeleteProjectByTitleRequest {
  title: string;
}
export interface IDeleteProjectResponse extends IResponseStatusCode {
  project: IProject;
}

// ----------------

// ---- Contact -----

export interface ISendFormEmailRequest {
  name: string;
  email: string;
  message: string;
}
export interface ISendFormEmailResponse extends IResponseStatusCode {}

// ------------------

// ------ AUTH ------

export interface ISubmitCredentialsRequest {
  login: string;
  password: string;
}
export interface ISubmitCredentialsResponse extends IResponseStatusCode {}

// ------------------
