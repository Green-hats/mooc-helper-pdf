import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { HtmlContent } from "@/components";
import type { SubjectiveQuestion } from "@/types";
import { QuestionCallout, QuestionCard } from "../QuestionCard";

interface SubjectiveProps {
  index: number;
  question: SubjectiveQuestion;
}

export function Subjective({ index, question }: SubjectiveProps) {
  const judges = question.judgeDtos ?? [];

  return (
    <QuestionCard
      index={index}
      typeLabel="主观题"
      score={question.score}
      title={question.title}
      analyse={question.analyse}
    >
      <QuestionCallout
        label="评分标准 / 参考答案"
        accentColor="primary.main"
        dataAnswer
      >
        {judges.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            暂无参考答案
          </Typography>
        ) : (
          judges.map((judge) => (
            <Box key={judge.id} sx={{ mb: 0.75, "&:last-child": { mb: 0 } }}>
              <HtmlContent html={judge.msg} />
            </Box>
          ))
        )}
      </QuestionCallout>
    </QuestionCard>
  );
}
