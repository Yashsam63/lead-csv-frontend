import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from '../Common/Navbar'
import CsvToJson from '../Services/CsvToJson';
import Cards from '../CardsGridHome';
import CardGrid from '../Common/Card';
import Footer from '../Common/Footer';

// #FAF7FF for home page background

const UserLayout = () => {

    const data = [
        {
            "SNo": 45.0,
            "First Name": "Gregory",
            "Last Name": "House",
            "Company Name": "Diagnostics Health Group",
            "Website": "https://dh-group.med/",
            "Phone Number": "609-555-0122",
            "Email": "ghouse@dh-group.med",
            "Response to Email": "Interested. Send the whitepaper over.",
            "Lead Generator Name": "Walter",
            "Lead Response Date": "23-Apr-26",
            "Sent to you date": "24/04/2026"
        },
        {
            "SNo": 46.0,
            "First Name": "Linda",
            "Last Name": "Belcher",
            "Company Name": "Ocean View Hospitality",
            "Website": "http://oceanviewhosp.com",
            "Phone Number": "201-555-9831",
            "Email": "linda.b@oceanviewhosp.com",
            "Response to Email": "Yes, I'd like to see more details on this.",
            "Lead Generator Name": "Joann Williamson",
            "Lead Response Date": "22-Apr-26",
            "Sent to you date": "23/04/2026"
        },
        {
            "SNo": 47.0,
            "First Name": "Nathan",
            "Last Name": "Drake",
            "Company Name": "Uncharted Expeditions",
            "Website": "https://uncharted-exp.com",
            "Phone Number": "310-555-4420",
            "Email": "n.drake@uncharted-exp.com",
            "Response to Email": "Hi Walter, looks promising. Send the info.",
            "Lead Generator Name": "Walter",
            "Lead Response Date": "23-Apr-26",
            "Sent to you date": "24/04/2026"
        },
        {
            "SNo": 48.0,
            "First Name": "Monica",
            "Last Name": "Geller",
            "Company Name": "Clean Slate Catering",
            "Website": "http://cleanslate.nyc",
            "Phone Number": "212-555-0909",
            "Email": "monica@cleanslate.nyc",
            "Response to Email": "Could you provide a breakdown of the services? Thanks.",
            "Lead Generator Name": "Joann Williamson",
            "Lead Response Date": "24-Apr-26",
            "Sent to you date": "24/04/2026"
        },
        {
            "SNo": 49.0,
            "First Name": "Arthur",
            "Last Name": "Morgan",
            "Company Name": "Blackwater Ranching Co.",
            "Website": "https://blackwater-ranch.com",
            "Phone Number": "512-555-1899",
            "Email": "amorgan@blackwater.com",
            "Response to Email": "Please send the details. I'll take a look this weekend.",
            "Lead Generator Name": "Walter",
            "Lead Response Date": "21-Apr-26",
            "Sent to you date": "22/04/2026"
        },
        {
            "SNo": 50.0,
            "First Name": "Leslie",
            "Last Name": "Knope",
            "Company Name": "Pawnee Public Works",
            "Website": "https://pawnee-indiana.gov",
            "Phone Number": "812-555-2015",
            "Email": "lknope@pawnee.gov",
            "Response to Email": "I love this idea! Please send everything you have immediately.",
            "Lead Generator Name": "Joann Williamson",
            "Lead Response Date": "24-Apr-26",
            "Sent to you date": "24/04/2026"
        },
        {
            "SNo": 51.0,
            "First Name": "Logan",
            "Last Name": "Roy",
            "Company Name": "Waystar Global",
            "Website": "https://waystarglobal.com",
            "Phone Number": "212-555-0001",
            "Email": "lroy@waystar.com",
            "Response to Email": "Send it to my assistant. I'll review it later.",
            "Lead Generator Name": "Walter",
            "Lead Response Date": "20-Apr-26",
            "Sent to you date": "21/04/2026"
        },
        {
            "SNo": 52.0,
            "First Name": "Kim",
            "Last Name": "Wexler",
            "Company Name": "Wexler & McGill Law",
            "Website": "http://wm-law.com",
            "Phone Number": "505-555-0178",
            "Email": "kim@wm-law.com",
            "Response to Email": "Yes, please send the documentation for review.",
            "Lead Generator Name": "Joann Williamson",
            "Lead Response Date": "23-Apr-26",
            "Sent to you date": "24/04/2026"
        },
        {
            "SNo": 53.0,
            "First Name": "Miles",
            "Last Name": "Morales",
            "Company Name": "Brooklyn Tech Design",
            "Website": "https://brooklyntech.io",
            "Phone Number": "718-555-3211",
            "Email": "m.morales@brooklyntech.io",
            "Response to Email": "Sounds cool. Shoot me an email with the specs.",
            "Lead Generator Name": "Walter",
            "Lead Response Date": "19-Apr-26",
            "Sent to you date": "20/04/2026"
        },
        {
            "SNo": 54.0,
            "First Name": "Diane",
            "Last Name": "Nguyen",
            "Company Name": "Hollywoo Media",
            "Website": "https://h-woo-media.com",
            "Phone Number": "323-555-6712",
            "Email": "d.nguyen@h-woo-media.com",
            "Response to Email": "Yes, please do send more info. I'm curious about the scope.",
            "Lead Generator Name": "Joann Williamson",
            "Lead Response Date": "24-Apr-26",
            "Sent to you date": "24/04/2026"
        }
    ]

    return (
        <div>
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer/>
        </div>
    )
}

export default UserLayout
