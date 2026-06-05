import React from 'react';

export default function OverPlay({className}) {
  return (
    <div className={'bg-[#131212] opacity-90 w-screen h-screen fixed top-0 left-0 right-0 bottom-0 z-40 ' + className} />
  );
}