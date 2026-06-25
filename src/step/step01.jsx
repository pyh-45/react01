import React from 'react';

const Step01 = () => {
    let title = "React";

    //JSX : js안에서 HTML을 작성할 수 있도록 해주는 리액트 문법
    //하나의 부모 요소로 감싸야함 (최상위에서)
    return (
        <>
            {/*1.class대신 className 사용*/}
            <div className='container'>class대신 className 사용</div>
            {/*2.하나로만 되어 있는 테그는 닫아줘야함 꼭*/}
            <img />
            <img></img>
            <div>안녕</div>
            {/*3. {}중괄호 안에서는 자바스크립트 문법을 사용할 수 있음*/}
            <h1>{'1+1'}</h1>
            <h1>{title}</h1>
        </>
    ) 
}

export default Step01;