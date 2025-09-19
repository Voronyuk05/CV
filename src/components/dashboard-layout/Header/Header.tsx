import toast from 'react-hot-toast';
import { useEffect, useState } from "react";
import { FaPhone } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const [isShowed, setIsShowed] = useState<boolean>(true);
    const [isChecked, setIsChecked] = useState<boolean>(false);
    const [isServicesMenuShowed, setIsServicesMenuShowed] = useState<boolean>(false)
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.addEventListener('resize', () => {
                if (window.document.body.clientWidth > 1200) {
                    setIsChecked(false)
                }
            })
    
            if (window.document.body.clientWidth > 1200) {
                setIsChecked(false)
            }
        }

        return () => window.removeEventListener('resize', () => {})
    }, [])

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.addEventListener("scroll", () => {
                if (window.scrollY > 50 && !isChecked) {
                    setIsScrolled(true)
                } else {
                    setIsScrolled(false)
                }
            })
        }
    }, [])

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.addEventListener('scroll', () => {
                console.log(window.scrollY);
                
                if (window.scrollY > (lastScrollY) && window.scrollY > 200 && !isChecked) {
                    setIsShowed(false)
                } else {
                  setIsShowed(true)
                }
                lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
            });
        }
    }, [])

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            setIsChecked(false)
            setIsServicesMenuShowed(false)
        }
    }

    const handleSetChecked = () => {
        setIsChecked(!isChecked)
        setIsServicesMenuShowed(false)
    }

    const handleCopyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        toast(`Copied to clipboard`,
            {
              style: {
                zIndex: 9999,
                borderRadius: '10px',
                background: '#615959',
                color: '#fff',
              },
            }
        )
    }

    return (
        <header className={`${isScrolled ? 'header-attached' : ''} ${!isShowed ? 'header-hidden' : ''} @header fixed top-0 h-28 flex flex-row items-start justify-between bg-secondaryBg w-full text-primary pt-8 px-4`}>
            <div className="@w-md flex flex-col items-start">
                <h1 className="text-lg">Ivan Voroniuk</h1>
                <h3 className="text-xs"><span className="text-accent">React</span> / <span className="text-accent">Next.js</span> Developer</h3>
            </div>
            <div className={`backdrop ${isChecked ? 'backdrop-showed' : ''}`} onClick={handleBackdropClick}>
                <div className="menu">
                    <div>

                    </div>
                    <div className="w-full h-auto flex flex-row flex-wrap justify-start gap-2">
                        <div className="w-full flex flex-row flex-wrap justify-start align-start gap-4">
                            <div className="contact-box" onClick={() => handleCopyToClipboard('+421 0952 501 890')}>
                                <FaPhone className="w-4 h-4"/>
                                <h4>+421 0952 501 890</h4>
                            </div>
                            <div className="contact-box" onClick={() => handleCopyToClipboard('ivoroniuk.work@gmail.com')}>
                                <IoMail className="w-4 h-4"/>
                                <h4>ivoroniuk.work@gmail.com</h4>
                            </div>
                        </div>
                        <div className="w-full flex flex-row flex-wrap justify-start align-center gap-2">
                            <div className="contact-icon">
                                <FaLinkedinIn className="w-4 h-4"/>
                            </div>
                            <div className="contact-icon">
                                <FaGithub className="w-4 h-4"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`burger ${isChecked ? 'burger-checked' : ''}`} onClick={handleSetChecked}>
                <span></span>
            </div>
        </header>
    )
}