
import trophy from "../assets/trophy.png";
import { QUESTION } from "./question";

export default function Summary({userAnswers}){
    const skippedAnswers = userAnswers.filter(answer =>answer === null);
    const correctAnswers  = userAnswers.filter((answer,index) =>answer === QUESTION[index].answers[0]);
    const skippedAnswersShare = Math.round ((skippedAnswers.length /userAnswers.length)*100);;
    const correctAnswersShare = Math.round((correctAnswers.length/userAnswers.length)*100);
    const wrongAnswersShare = (100 - skippedAnswersShare - correctAnswersShare);


    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-r  from-purple-900 to-indigo-900 p-6">
        <div className="bg-purple-200/10 backdrop-blur-sm rounded-md mt-5 p-9 shadow-lg max-w-md mx-auto flex flex-col items-center">
 
        <img src={trophy} alt="Trophy" className="h-30 w-28 mb-4" />
        <h2 className="text-3xl text-white  font-bold">Quiz Completed!</h2>
        <div className="flex justify-around  border-b border-purple-300 pb-4 mb-6">
            <p  className="text-lg">
                <span className=" block text-2xl font-bold">{skippedAnswersShare}%</span>
                <span>Skipped</span>
            </p>
             <p className="text-lg">
                <span className=" block text-2xl font-bold">{correctAnswersShare}%</span>
                <span>Answered Correctly</span>
            </p>
             <p className="text-lg">
                <span className=" block text-2xl font-bold">{wrongAnswersShare}%</span>
                <span>Answered Incorrectly</span>
            </p>
        </div>
        <ol className="space-y-6 text-center">
            {userAnswers.map((answer,index) =>{
                let cssClasses ='';
                if(answer === null){
                    cssClasses = 'text-yellow-400';
                } else if(answer ===QUESTION[index].answers[0]){
                    cssClasses = 'text-green-400 font-semibold';
                } else{
                    cssClasses ='text-red-400';
                }
                return(
            <li key={index} className="bg-purple-900/30 p-4 rounded-lg">
                <h3  className="text-lg font-bold mb-1">{index+1}</h3>
                <p className="mb-2">{QUESTION[index].txt }</p>
                <p className={cssClasses}>{answer ?? 'Skipped'}</p>
            </li>)
            })}
        </ol>
      </div>
      </div>

    
    )
}