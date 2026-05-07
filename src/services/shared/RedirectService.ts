import { Redirect } from "@/models/Redirect";

export class RedirectService {
  async findRedirect(fromUrl: string) {
    return Redirect.findOne({ fromUrl, isActive: true }).exec();
  }
}

export const redirectService = new RedirectService();
