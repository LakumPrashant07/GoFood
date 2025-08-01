import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <div>
            <footer className="d-flex flex-wrap justify-content-center align-items-center py-3 my-4 border-top">
                <div className="d-flex align-items-center">
                    <Link to="/" className="mb-3 me-2 mb-md-0 text-muted text-decoration-none lh-1">
                        {/* Logo or icon here if needed */}
                    </Link>
                    <span className="text-muted text-center">© 2025 GoFood, Inc</span>
                </div>
            </footer>
        </div>
    );
}






