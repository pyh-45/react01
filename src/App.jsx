import './App.css'
import Step01 from './step/step01'
import Step02 from './step/Step02'
import Step03 from './step/Step03'
import Step04 from './step/Step04'
function App() {


  return (
    <>
     {/* 컴포넌트:재사용 가능한 코드 조걱(버튼, 텍스트, 이미지 등등...)*/}
      <Comp></Comp>
      <Comp></Comp>
      <Comp></Comp>
      <Comp></Comp>
      <Comp></Comp>
      <Comp />
      <Step01 />
      <Step02 />
      <Step03 />
      <Step04 title='게시판제목' conteent='게시판내용' name='작성자' />
      <Step04 title='게시판제목2' conteent='게시판내용2' name='작성자2' />
    </>
  )
}

// 같은 파일에서 컴폰넌트 생성
// 긴 html을 한 단어로 깔끔하게 치환할 수 있는 문법, 작명시 영어대문자로 시작
// 함수표현식, 함수선언식 둘 다 가능
function Comp(){
  return <div>컴포넌트</div>
}
export default App
