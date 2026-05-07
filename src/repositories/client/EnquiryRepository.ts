import { BaseRepository } from "../BaseRepository";
import { Enquiry, IEnquiry } from "@/models/Enquiry";

export class EnquiryRepository extends BaseRepository<IEnquiry> {
  constructor() { super(Enquiry); }
}
