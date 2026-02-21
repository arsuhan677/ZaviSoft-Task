import logo1 from "@/src/assets/Group 1.png";
import Image from "next/image";
import Link from "next/link";

import facebook from "@/src/assets/ic_baseline-facebook.png";
import instagram from "@/src/assets/mdi_instagram.png";
import tiktok from "@/src/assets/ic_baseline-tiktok.png";
import tweeter from "@/src/assets/mdi_twitter.png";

import logo from "@/src/assets/Logo (1).png"

export default function Footer() {
  return (
    <>
      <div className="pb-20 ">
        {/* footer-top */}
        <div className="bg-[#4A69E2] px-4 pt-5 md:px-12 lg:px-18 md:pt-16 pb-30 md:flex justify-between items-center rounded-[16px] md:rounded-[30px] lg:rounded-[48px]">
          <div className="w-full md:w-[60%] lg:w-[50%] flex flex-col space-y-9 md:space-y-6 ">
            <div className="flex flex-col space-y-4">
              <h3 className="font-primary uppercase font-semibold text-[30px] md:text-[38px] lg:text-[48px] leading-8 md:leading-14 tracking-tight">
                Join our KicksPlus Club & get 15% off
              </h3>
              <p className="md:text-[16px] lg:text-[20px] font-secondary">
                Sign up for free! Join the community.
              </p>
            </div>

            <div className="flex space-x-2.5 md:w-full lg:w-[80%]">
              <input
                type="text"
                className="border px-4 py-2.5 rounded-xl w-full"
                placeholder="Email Address"
              />
              <button className="bg-black cursor-pointer rounded-xl px-6 py-2 font-primary font-medium uppercase">
                Submit
              </button>
            </div>
          </div>
          <div className="md:flex justify-center items-center w-full md:w-[30%] lg:w-[40%] ">
            <div className=" relative w-50 h-20 md:w-87.75 md:h-22">
              <Image src={logo1} fill alt="logo" className=" object-contain" />
            </div>
          </div>
        </div>

        {/* footer-bottom */}
        <div className="bg-[#000000] -mt-20 px-4 pt-6 md:px-18 md:pt-16 flex flex-col space-y-13 md:space-y-25 justify-between items-center md:rounded-[30px] lg:rounded-[48px]">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className=" md:col-span-2">
              <h3 className="md:text-[28px] lg:text-[36px] text-[#FFA52F] font-primary font-semibold">
                About us
              </h3>
              <p className="md:text-[16px] lg:text-[20px] font-secondary w-[90%]">
                We are the biggest hyperstore in the universe. We got you all
                cover with our exclusive collections and latest drops.
              </p>
            </div>
            <div className=" col-span-1 space-y-2">
              <h3 className="md:text-[18px] lg:text-[24px] text-[#FFA52F] font-primary font-semibold">
                Categories
              </h3>
              <div>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Runners</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Sneakers</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Basketball</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Outdoor</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Golf</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Hiking</p>
                </Link>
              </div>
            </div>
            <div className=" col-span-1 space-y-2">
              <h3 className="md:text-[18px] lg:text-[24px] text-[#FFA52F] font-primary font-semibold">
                Company
              </h3>
              <div>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">About</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Contact</p>
                </Link>
                <Link href="/">
                  <p className="md:text-[16px] lg:text-[20px] font-secondary">Blog</p>
                </Link>
              </div>
            </div>
            <div className=" col-span-1 space-y-2">
              <h3 className="md:text-[18px] lg:text-[24px] text-[#FFA52F] font-primary font-semibold">
                Follow us
              </h3>
              <div className="flex space-x-4">
                <Link href="/" className="w-4 h-4 lg:w-6lg:h-6 relative">
                  <Image
                    src={facebook}
                    fill
                    alt="facebook"
                    className="object-contain"
                  />
                </Link>
                <Link href="/" className="w-4 h-4 lg:w-6lg:h-6 relative">
                  <Image
                    src={instagram}
                    fill
                    alt="facebook"
                    className="object-contain"
                  />
                </Link>
                <Link href="/" className="w-4 h-4 lg:w-6lg:h-6 relative">
                  <Image
                    src={tweeter}
                    fill
                    alt="facebook"
                    className="object-contain"
                  />
                </Link>
                <Link href="/" className="w-4 h-4 lg:w-6lg:h-6 relative">
                  <Image
                    src={tiktok}
                    fill
                    alt="facebook"
                    className="object-contain"
                  />
                </Link>
                
              </div>
            </div>
          </div>
          <Link href="/" className="w-85 h-13 md:w-180 md:h-28 lg:w-318 lg:h-50  relative">
                  <Image
                    src={logo}
                    fill
                    alt="facebook"
                    className="object-contain"
                  />
                </Link>
        </div>
      </div>
    </>
  );
}