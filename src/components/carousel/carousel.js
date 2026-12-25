import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./carousel.module.css";

export const Carousel = ({ items }) => {
  return (
    <Swiper
      navigation={true}
      pagination={true}
      modules={[Navigation, Pagination]}
    >
      {React.Children.map(items, (item) => <SwiperSlide>{item}</SwiperSlide>)}
    </Swiper>
  );
};
