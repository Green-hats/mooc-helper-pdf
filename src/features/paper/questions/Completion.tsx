import Typography from "@mui/material/Typography";
import { HtmlContent } from "@/components";
import { getQuestionTypeLabel, type ObjectiveQuestion } from "@/types";
import { formatCompletionAnswer } from "@/utils";
import { QuestionCallout, QuestionCard } from "../QuestionCard";

interface CompletionProps {
  index: number;
  question: ObjectiveQuestion;
}

export function Completion({ index, question }: CompletionProps) {
  const answerHtml = formatCompletionAnswer(question.stdAnswer);

  return (
    <QuestionCard
      index={index}
      typeLabel={getQuestionTypeLabel(question.type)}
      score={question.score}
      title={question.title}
      analyse={question.analyse}
    >
      <QuestionCallout label="参考答案" accentColor="primary.main" dataAnswer>
        <Typography component="div">
          {answerHtml ? <HtmlContent html={answerHtml} /> : "暂无标准答案"}
        </Typography>
      </QuestionCallout>
    </QuestionCard>
  );
}
