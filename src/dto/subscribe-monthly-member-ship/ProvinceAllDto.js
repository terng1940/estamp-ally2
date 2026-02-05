export class ProvinceAllDto {
  constructor({ sort_lang}) {
    this.sort_lang = sort_lang;
  }

  toJSON() {
    return {
      sort_lang: this.sort_lang,
    };
  }
}