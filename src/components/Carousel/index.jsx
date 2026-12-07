//import Slider from "react-slick";
import SliderImport from "react-slick";

const Slider = SliderImport.default ?? SliderImport;
import "./carousel.css";

export function Carousel({children}){
   
    const settings ={
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow:3,
        slidesToScroll:3
    };

    return(
        <div>
            <Slider {...settings}>
                {children}
            </Slider>
        </div>
    );
    
}

export default Carousel;