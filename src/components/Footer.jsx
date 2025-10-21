const currentYear = new Date().getFullYear();

export default function Foooter() {
    return (
        <footer>
            <p>© Copyright {currentYear}</p>
        </footer>
    )
}