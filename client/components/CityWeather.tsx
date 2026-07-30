import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchLocalWeather } from "../apis/api";


export default function CityWeather() {
  const { id } = useParams()
  


  const {
    data: city,
    isPending,
    error,
  } = useQuery({
    queryKey: ['city', id],
    queryFn: () => fetchLocalWeather()
  })
}