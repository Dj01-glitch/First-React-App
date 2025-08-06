import React from 'react'
import './footer.css';
import amazonLogo from '../../Assets/amazonLogo.png'
const Footer = () => {
    return (
        <div className="footer">
            <div className="footerContent">
                <div className="footerCont1">
                    <div className="contentFooterTitle">Connect With Us</div>
                    <div className="contentFooterSubTitlediv">
                        <div className="contentFooterSubTitleCont">Linkedin</div>
                        <div className="contentFooterSubTitleCont">Github</div>
                        <div className="contentFooterSubTitleCont">Facebook</div>
                    </div>
                </div>

                <div className="footerCont1">
                    <div className="contentFooterTitle">Contact </div>
                    <div className="contentFooterSubTitlediv">
                        <div className="contentFooterSubTitleCont">7980352834</div>
                        <div className="contentFooterSubTitleCont">durjoychatterjee59@gmail.com</div>
                    </div>
                </div>
            </div>
            <div className="amazonImg">
                <img className='amazonImgFooter' src={amazonLogo} />
            </div>
                 <div style={{ whiteSpace: 'nowrap' }}>Copyright © Durjoy Chatterjee</div>
            </div>

    )
}

export default Footer