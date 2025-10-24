import UrlRepository from "@/repositories/UrlRepository";
import shortId from "shortid";

class UrlShortenerService {
  private urlRepository;

  constructor() {
    this.urlRepository = new UrlRepository();
  }

  async shortenUrl(originalUrl: string): Promise<string> {
    let url = await this.urlRepository.getUrlByOriginalUrl(originalUrl);

    // if the id has already been generated before, return it
    if (url) {
      return url.shortUrl;
    }

    let shortUrl = shortId(); // generate unique id
    url = await this.urlRepository.getUrlByShortUrl(shortUrl);

    // keep generating until we get a unique one
    while (url) {
      shortUrl = shortId();
      url = await this.urlRepository.getUrlByShortUrl(shortUrl);
    }

    await this.urlRepository.createUrl(originalUrl, shortUrl);
    return shortUrl;
  }

  async getAllUrls() {
    return await this.urlRepository.getAllUrls();
  }

  async getUrlByShortUrl(shortUrl: string) {
    return await this.urlRepository.getUrlByShortUrl(shortUrl);
  }
}

export default UrlShortenerService;
