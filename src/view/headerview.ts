import { Creator } from "../tools/creator";
import type { genre } from "../types/types";

import {
  formParams,
  genreButtonParams,
  headerParams,
  liParams,
  searchBarParams,
  ulParams,
} from "./headerparams";

export class HeaderView {
  headerElem: HTMLElement;
  genreData: genre[];
  formElem: HTMLElement | null;

  constructor(genres: genre[]) {
    this.headerElem = new Creator(headerParams).getTag();
    this.genreData = genres;
    this.formElem = null;

    this.createMenu();
    this.createSearchBar();
  }

  private createMenu(): void {
    const genreList = new Creator(ulParams).getTag();

    this.genreData.forEach((movieGenre) => {
      const item = new Creator(liParams).getTag();

      const genreButton = new Creator({
        ...genreButtonParams,
        text: movieGenre.name,
        attributes: {
          ...genreButtonParams.attributes,
          "data-name": movieGenre.name,
          "data-id": movieGenre.id,
        },
      }).getTag();

      genreList.append(item);
      item.append(genreButton);
    });

    this.headerElem.append(genreList);
  }
  private createSearchBar(): void {
    this.formElem = new Creator(formParams).getTag();
    const searchBar = new Creator(searchBarParams).getTag();
    this.formElem.append(searchBar);
    this.headerElem.append(this.formElem);
  }
}
