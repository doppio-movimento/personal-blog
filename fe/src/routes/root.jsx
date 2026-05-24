import { Outlet, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import config from '~/config';
import Header from '~/components/header/Header';
import './root.scss';

axios.defaults.baseURL = config.apiUrl;

export async function loader() {
    const previews = await axios.get('/api/get_blog_previews').then((res) => {
        return res.data;
    });
    return { previews };
}

const Root = (props) => {
    return (
        <div className="">
            <Header />
            <div className="relative mx-auto w-[93%] h-[79vh]">
                <Outlet />
            </div>
        </div>
    );
};

export default Root;
