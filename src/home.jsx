import logo from './logo_rida.jpg';
import './home.css'

function Home() {
    const openLinkedIn = () => {
        window.open('https://www.linkedin.com/in/boukhalfa-mohammed-rida-sid-ahmed-b4931b247/', '_blank');
    };
    const openEmail = () => {
        window.open('mailto:boukhalfamohammedridasidahmed@gmail.com', '_blank');
    };
    const openGitHub = () => {
        window.open('https://github.com/RidaBoukhalfa', '_blank');
    };
    const openFacebook = () => {
        window.open('https://www.facebook.com/rida.mohamed.7509836/', '_blank');
    };
    const openInstagram = () => {
        window.open('https://www.instagram.com/YOUR_USERNAME', '_blank');
    };
    const openWhatsApp = () => {
        window.open('https://wa.me/+213698364549', '_blank');
    };
    const openTelegram = () => {
        window.open('https://t.me/Mohammed_Rida_Boukhalfa', '_blank');
    };

    return (
        <div className='home-container'>
            <img className='logo' src={logo} alt="Logo" />
            <h1 className='title'>Boukhafa Mohammed Rida Sid Ahmed</h1>
            <hr style={{ width: '60%', border: '0.5px solid #FBBF24', margin: '0 auto 10px' }} />
            <p className='desc'>Software & Artificial Intelligence & Data Analysis Engineer.</p>
            <div className='btn-links'>
                <button className='btn' onClick={openEmail}>Email</button>
                <button className='btn' onClick={openGitHub}>GitHub</button>
                <button className='btn' onClick={openLinkedIn}>LinkedIn</button>
                <button className='btn' onClick={openInstagram}>Instagram</button>
                <button className='btn' onClick={openFacebook}>Facebook</button>
                <button className='btn' onClick={openWhatsApp}>WhatsApp</button>
                <button className='btn' onClick={openTelegram}>Telegram</button>
            </div>

        </div>
    )
}

export default Home;