import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Typography from "@mui/material/Typography";
import { HtmlContent } from "@/components";
import { getQuestionTypeLabel, type ObjectiveQuestion } from "@/types";
import { QuestionCard } from "../QuestionCard";

interface MultipleChoiceProps {
  index: number;
  question: ObjectiveQuestion;
}

export function MultipleChoice({ index, question }: MultipleChoiceProps) {
  const options = question.optionDtos ?? [];

  return (
    <QuestionCard
      index={index}
      typeLabel={getQuestionTypeLabel(question.type)}
      score={question.score}
      title={question.title}
      analyse={question.analyse}
      titleSpacing={1}
    >
      <FormControl>
        <FormGroup>
          {options.map((option) => (
            <FormControlLabel
              key={option.id}
              sx={{ cursor: "default" }}
              control={
                <Checkbox
                  checked={Boolean(option.answer)}
                  readOnly
                  disableRipple
                  onChange={() => {}}
                />
              }
              label={
                <Typography
                  component="div"
                  fontWeight={option.answer ? 600 : 400}
                  color={option.answer ? "primary.main" : "text.primary"}
                >
                  <HtmlContent html={option.content} />
                </Typography>
              }
            />
          ))}
        </FormGroup>
      </FormControl>
    </QuestionCard>
  );
}
