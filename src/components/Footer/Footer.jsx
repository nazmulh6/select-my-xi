import React from 'react';
import footerImg from '../../assets/logo-footer.png'

const Footer = () => {
    return (
        <div className='bg-black'>
            <footer className='max-w-[1200px] mx-auto text-white'>
                <div className='flex justify-center'><img src={footerImg} alt="" /></div>

                <div className='flex justify-around'>
                    <div className='flex-1'>
                        <h2>About</h2>
                        <p>We are a passionate team dedicated to providing the best services to our customers.</p>
                    </div>
                    <div className='flex-1'>
                        <h2>Quick Links</h2>
                        <ul>
                            <li>Home</li>
                            <li>Services</li>
                            <li>About</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div className='flex-1'>
                        <h2>Subscribe</h2>
                        <p>Subscribe to our newsletter for the latest updates.</p>
                        <input className='p-3 rounded-xl border-2 border-white rounded-r-none' placeholder='Enter your email..' type="text" name="" id="" /><button className='p-3 rounded-xl border-2 rounded-l-none border-white'>Subscribe</button>
                    </div>
                </div>

            </footer>
        </div>
    );
};

export default Footer;