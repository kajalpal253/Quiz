import { useRef } from "react";


export default function Answers({answers,selectedAnswer,answerState,onSelectd}){
      const shuffledAnswer =useRef();
    
    if(!shuffledAnswer.current){
  shuffledAnswer.current = [...answers];
  shuffledAnswer.current.sort(() => Math.random() - 0.5);
}
    return(
    <ul className="space-y-4 mt-5">
          {shuffledAnswer.current.map((answer) => {
            const isSelected = selectedAnswer=== answer;
            let cssClasses ='';

            if(answerState ==='answered' && isSelected){
                cssClasses ='selected'
            }

            if((answerState === 'correct' || answerState === 'wrong') && isSelected){
                cssClasses =answerState;
            }
            return  <li key={answer}>

             <button
  onClick={() => onSelectd(answer)} disabled={answerState !==''}
  className={`w-full transition-all duration-200 py-3 px-6 rounded-full shadow-md font-medium text-stone-900
    ${cssClasses === 'selected' ? 'bg-yellow-400' : ''} 
    ${cssClasses === 'correct' ? 'bg-green-400 text-white' : ''}
    ${cssClasses === 'wrong' ? 'bg-red-400 text-white' : ''}
    ${!cssClasses ? 'bg-blue-500 hover:bg-purple-600' : ''}
  `}
>
  {answer}
</button>

            </li>
          })}
        </ul>
    )
}