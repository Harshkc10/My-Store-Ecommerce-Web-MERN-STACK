import React from "react";
import Carousel from "../components/carousel/carousel";
import "./home.css";
import HomeDeal from "../components/Deals and Offfers/HomeDeal";
import CategoryBar from "../components/Category Bar/CategoryBar";
import FeaturesBar from "../components/FeatureBar/FeatureBar";
import HotDeals from "../components/HotDeals/HotDeals";
import HomeSlider from "../components/slider/HomeSlider";
import PromoPage from "../components/promo page/PromoPage";
import img from "../../../assets/Images/SW2.jpg";

const Home = () => {
  const slides = [
    {
      _id :"1",
      Name : "Smart Watches",
      Description : "Smart Watches are the new trend. Get your's now!",
      bgImage : "/BackGround/BG.avif",
    },
    {
      _id :"2",
      Name : "Laptops",
      Description : "Laptops for all your needs. Explore our collection.",
      bgImage : "/BackGround/BG2.avif",
    },
    {
      _id :"3",
      Name : "Smart Phones",
      Description : "Smart Phones for all budgets. Find the perfect one for you.",
      bgImage : "/BackGround/BG3.avif",
    }

  ];
  const ImageUrl = img;
  return (
    <div>
      <CategoryBar />
      <Carousel slides={slides} />
      <FeaturesBar />
      <HomeSlider />
      <PromoPage imageUrl={ImageUrl} productId={'68e649ba188e8304cb157b1f'}/>
      <HomeDeal />
      <HotDeals />
    </div>
  );
};

export default Home;
