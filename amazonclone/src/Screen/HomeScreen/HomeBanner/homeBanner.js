import React, { useState } from 'react';
import './homeBanner.css';
import homeBannerItemProduct from '../../../homeProduct.json';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { ArrowBack, ArrowBackIosIcon, ArrowForward } from '@mui/icons-material';

const HomeBanner = () => {
    const bannerImages = [
        'https://images-eu.ssl-images-amazon.com/images/G/31/img23/GW/P42/Boult_3000x1200-PC._CB543542644_.jpg',
        'https://images-eu.ssl-images-amazon.com/images/G/31/img22/Baby/cnnjpp1/Baby/Homepage_DesktopHeroTemplate_3000x1200_1._CB580021402_.jpg',
        'https://images-eu.ssl-images-amazon.com/images/G/31/img23/Beauty/GW/yesbank/makeup_PC._CB796616147_.png',
        'https://images-eu.ssl-images-amazon.com/images/G/31/2025/LawnGarden/GWHEROJULY/GW-Hero-Pc-Gardening-Essential._CB788819749_.jpg',
        'https://images-eu.ssl-images-amazon.com/images/G/31/IMG24/Smart_Watches/PD_25/MED_hero_PC._CB788843578_.png',
        'https://images-eu.ssl-images-amazon.com/images/G/31/img21/MA2025/GW/BAU/Unrec/PC/934044814._CB551384116_.jpg',
        'https://m.media-amazon.com/images/G/31/img23/WA/July/PD/XGL/header/comb/eng-mob.gif'
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNextImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    };
    const handlePrevImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1) % bannerImages.length);
    };

    return (
        <div className="homeBanner">
            <div className="scrollDiv">
                <img
                    className="homeBannerimg"
                    src={bannerImages[currentIndex]}
                    alt="Banner"
                />

                {/* Arrow button on top right */}
                <button className="topRightArrowBtn" onClick={handleNextImage}>
                    <ArrowForward/>
                </button>
                <button className="topLeftArrowBtn" onClick={handlePrevImage}>
                    <ArrowBack/>
                </button>
            </div>

            <div className="grayBackgroundHomeBanner"></div>

            <div className="homeBannerItemDiv">
                {homeBannerItemProduct.product.map((item, ind) => (
                    <div className="homeBannerItemDivCard" key={ind}>
                        <div className="homeBannerItemDivCardTitle">{item.itemTitle}</div>
                        <div className="imgHomeBannerItemDivCard">
                            {item.imgs.map((it, idx) => (
                                <div className="imgBannerHomeDiv" key={idx}>
                                    <img className="imgBannerHomeDivImg" src={it.src} alt={it.label} />
                                    <div className="imgBannerImgName">{it.label}</div>
                                </div>
                            ))}
                        </div>
                        <div className="seeMoreHomeBanner">See More</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeBanner;
