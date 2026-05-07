import { cloudinary } from "@/config/cloudinary";

interface SignatureResult {
  signature: string;
  timestamp: number;
  api_key: string;
  cloud_name: string;
  folder?: string;
}

interface SignatureOptions {
  folder?: string;
  transformation?: string;
  tags?: string[];
}

export class UploadService {
  generateSignature(options: SignatureOptions = {}): SignatureResult {
    const timestamp = Math.round(Date.now() / 1000);

    const paramsToSign: Record<string, string | number | string[]> = {
      timestamp,
      ...(options.folder && { folder: options.folder }),
      ...(options.transformation && { transformation: options.transformation }),
      ...(options.tags?.length && { tags: options.tags }),
    };

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      cloudinary.config().api_secret as string
    );

    return {
      signature,
      timestamp,
      api_key: cloudinary.config().api_key as string,
      cloud_name: cloudinary.config().cloud_name as string,
      ...(options.folder && { folder: options.folder }),
    };
  }

  // Optional: delete an asset from Cloudinary by public_id
  async deleteAsset(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId);
  }
}