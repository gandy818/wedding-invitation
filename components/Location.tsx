"use client";

import { motion, type Variants } from "framer-motion";
import { MapPin } from "lucide-react";

export default function Location() {
  const handleCopy = () => {
    navigator.clipboard.writeText("서울 강서구 강서로 388").then(
      () => alert("주소가 복사되었습니다. 😉"),
      () => alert("주소 복사에 실패했습니다. 🥲"),
    );
  };

  const container: Variants = {
    hidden: { opacity: 0, y: 32 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 3.2,
        ease: [0.16, 1, 0.3, 1], // 부드러운 easeOut
        staggerChildren: 0.06,
        delayChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className=" bg-[#F5F9F5] flex flex-col items-center justify-center px-6 py-16 text-center text-gray-800"
    >
      <div className="mb-10">
        <p className="text-[14px] tracking-[0.25em] text-[#b5cda4] mb-2 font-[EBGaramond]">
          LOCATION
        </p>
        <h1 className="text-[18px] font-semibold">오시는 길</h1>
      </div>

      <div className="text-[15px] leading-relaxed mb-10">
        <p
          className="flex items-center justify-center gap-2"
          onClick={handleCopy}
        >
          <MapPin className="text-[#b5cda4] w-4 h-4" />
          서울 강서구 강서로 388
        </p>
        <p className="text-gray-600 mt-4 text-[15px]">
          더베뉴지서울 1층 네이처홀
        </p>
      </div>

      <div className="w-full max-w-md  overflow-hidden shadow-sm bg-white">
        {/* 지도 */}
        <div>
          {/* <div>
            <a
              href="https://map.kakao.com/?urlX=464504.9999999995&urlY=1127990.0000000023&itemId=8700757&q=%EB%8D%94%EB%B2%A0%EB%89%B4%EC%A7%80%EC%84%9C%EC%9A%B8&srcid=8700757&map_type=TYPE_MAP&from=roughmap"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="map"
                src="http://t1.daumcdn.net/roughmap/imgmap/dbeb270bc776477d856f38c142602b1abbd576e1fc28332835faaf3a9b99c899"
                width="100%"
                height="358px"
                alt="더베뉴지서울 지도"
              />
            </a>
          </div> */}
          <div className="relative h-[360px] w-[640px] font-sans text-xs font-normal text-[#333]">
            <div className="h-[360px]">
              <a
                href="https://map.kakao.com/?urlX=464504.9999999995&urlY=1127990.0000000023&itemId=8700757&q=%EB%8D%94%EB%B2%A0%EB%89%B4%EC%A7%80%EC%84%9C%EC%9A%B8&srcid=8700757&map_type=TYPE_MAP&from=roughmap"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  className="h-[358px] w-[638px]"
                  src="http://t1.kakaocdn.net/roughmap/imgmap/893cfdf503dbce5a219ea9722b649ac192e0a92dbc9f4228179e966f2f3fd40c"
                  alt="더베뉴지서울 지도"
                />
              </a>
            </div>
          </div>
        </div>

        {/* 하단 바 */}
        <div className="flex items-center justify-between px-4 py-3  border-gray-200 bg-white text-sm">
          <div
            className="flex items-center gap-2 text-gray-700 text-[14px]"
            onClick={handleCopy}
          >
            <MapPin className="text-gray-500 w-4 h-4 " />
            서울 강서구 강서로 388
          </div>
          <a
            href="https://map.kakao.com/link/to/서울 강서구 강서로 388"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[14px] text-[#6ea682] font-medium hover:underline"
          >
            카카오 길찾기
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13.172 12 8.222 7.05l1.414-1.414L16 12l-6.364 6.364-1.414-1.414L13.172 12Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* ====== 네비게이션 / 교통 안내 ====== */}
      <div className="w-full max-w-md text-left mt-10 text-gray-700 text-[15px] leading-relaxed">
        {/* 네비게이션 */}
        <div className="mb-8">
          <h3 className="font-semibold mb-2 text-[16px]">내비게이션</h3>
          <p className="text-gray-500 mb-4 text-[14px]">
            버튼을 누르면 앱에서 길안내가 시작됩니다.
          </p>
          <div className="flex justify-between ">
            <a
              href="nmap://search?query=더베뉴지서울&appname=https://ourfirstletter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex text-[14px] items-center  justify-center w-[31%] py-2 rounded-lg shadow-lg bg-white transition"
            >
              <img
                src="/assets/icons/navermap.jpg"
                alt="네이버지도"
                className="w-5 h-5 mr-1"
              />
              <span className="mt-1">네이버지도</span>
            </a>
            <a
              href="tmap://search?name=더베뉴지서울"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center  text-[14px] justify-center w-[31%] py-2 rounded-lg shadow-lg bg-white transition"
            >
              <img
                src="/assets/icons/tmap.png"
                alt="티맵"
                className="w-5 h-5 mr-1"
              />
              <span className="mt-1">티맵</span>
            </a>
            <a
              href="http://place.map.kakao.com/8700757"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-[14px] justify-center w-[31%] py-2 rounded-lg shadow-lg bg-white transition"
            >
              <img
                src="/assets/icons/kakaomap.png"
                alt="카카오맵"
                className="w-5 h-5 mr-1"
              />
              <span className="mt-1">카카오맵</span>
            </a>
          </div>
        </div>

        {/* 지하철 */}
        <div className="border-t border-gray-200 pt-5 mt-5">
          <h3 className="font-semibold mb-2 text-[16px]">지하철</h3>
          <ul className="text-[14px]  text-gray-600 space-y-1">
            <li>· 5호선 발산역 3번 출구 방향 1분 이내</li>
            <li>· 9호선 양천향교역 6번 출구 도보 10분 직진</li>
          </ul>
        </div>

        {/* 버스 */}
        <div className="border-t border-gray-200 pt-5 mt-5">
          <h3 className="font-semibold mb-2 text-[16px]">버스</h3>
          <ul className="text-[14px] text-gray-600 space-y-1">
            <li className="mb-4">· 발산역 정류장 하차</li>
            <li>
              <strong className="text-gray-800 text-[14px]">지선버스</strong>{" "}
              6630, 6632, 6642, 6645, 6648, 6657, 6712
            </li>
            <li>
              <strong className="text-gray-800 text-[14px]">간선버스</strong>{" "}
              601, 605, 652, 654, 661
            </li>
            <li>
              <strong className="text-gray-800 text-[14px]">공항버스</strong>{" "}
              6003
            </li>
            <li>
              <strong className="text-gray-800 text-[14px]">일반버스</strong>{" "}
              60, 60-3, 88, 1002
            </li>
            <li>
              <strong className="text-gray-800 text-[14px]">직행버스</strong>{" "}
              3000, 8000
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
