import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import './Banner.css'
function Banner() {
  return (
    <div className='banner container'>
<Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
         <SwiperSlide> <img src="https://images.uzum.uz/d2dbu3viub33ceg91gi0/main_page_banner.jpg" alt="" /> </SwiperSlide>
        <SwiperSlide> <img src="https://images.uzum.uz/cvcg2f3vgbkm5ehkika0/main_page_banner.jpg" alt="" /> </SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d2i3ch52lln7hego3150/main_page_banner.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d2dh7kd2lln261oslea0/main_page_banner.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d2aagb7iub3csu9vhgl0/main_page_banner.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d244taviub3f4ir0a5ig/main_page_banner.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d244taviub3f4ir0a5ig/main_page_banner.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d1vmvor4eu2vdgd76kdg/main_page_banner.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://images.uzum.uz/d2dc1md2lln261osj5h0/main_page_banner.jpg" alt="" /></SwiperSlide>

      </Swiper> 
    </div>
  )
}

export default Banner