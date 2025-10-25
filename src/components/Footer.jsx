import JavaScript from "/src/assets/javascript.svg";
import React from "/src/assets/react.svg";
import Django from "/src/assets/django-icon.svg";
import PostgreSQL from "/src/assets/postgresql.svg";

export default function Footer() {
    return (
        <>
            <footer>
                <div className="subLinks">
                    <img src={JavaScript} alt="javascript logo"/>
                    <img src={React} alt="react logo"/>
                    <img src={Django} alt="django logo"/>
                    <img src={PostgreSQL} alt="postgresql logo"/>
                </div>
            </footer>
        </>
    );
}