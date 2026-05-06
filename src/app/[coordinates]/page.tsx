"use client";
import CurrentWeatherCard from "@c/homePage/current-weather-card";
import ForecastWeatherSwiper from "@c/homePage/forecast-weather-swiper";
import { useAppConfig } from "@c/layout";
import { use, useEffect } from "react";
import SectionWrapper from "@/commonComponents/section-wrapper";

interface CityPageProps {
  params: Promise<{
    coordinates: string;
  }>;
}

const CityPage = (props: CityPageProps) => {
  const { coordinates: rawCoordinates } = use(props.params);
  const { coordinates, setCoordinates } = useAppConfig();
  useEffect(() => {
    const [lat, lon] = rawCoordinates.split("%2C");
    setCoordinates({
      lat: parseFloat(lat),
      lon: parseFloat(lon),
    });
  }, [rawCoordinates, setCoordinates]);
  return (
    <SectionWrapper
      direction={{
        xs: "column",
        lg: "row",
      }}
      mt={"10%"}
      spacing={2}
      alignItems={{ lg: "flex-end" }}
      justifyContent={"space-between"}
    >
      {coordinates ? (
        <>
          <CurrentWeatherCard
            width={{
              xs: 1,
              lg: 0.4,
            }}
          />
          <ForecastWeatherSwiper />
        </>
      ) : null}
    </SectionWrapper>
  );
};

export default CityPage;
