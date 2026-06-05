/* eslint-disable @next/next/no-img-element */

import 'react-toastify/dist/ReactToastify.css';

import React from 'react';
import {ToastContainer} from 'react-toastify';

function Layout({children}) {

  return (
    <div className="min-w-full min-h-full lg:overflow-hidden overflow-auto">
      {children}
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default Layout;

