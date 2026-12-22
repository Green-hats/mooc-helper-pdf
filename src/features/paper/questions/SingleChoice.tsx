import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Typography from "@mui/material/Typography";
import { HtmlContent } from "@/components";
import { getQuestionTypeLabel, type ObjectiveQuestion } from "@/types";
import { QuestionCard } from "../QuestionCard";

interface SingleChoiceProps {
  index: number;
  question: ObjectiveQuestion;
}

export function SingleChoice({ index, question }: SingleChoiceProps) {
  const options = question.optionDtos ?? [];
  const correctOption = options.find((item) => item.answer);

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
        <RadioGroup
          value={correctOption ? String(correctOption.id) : ""}
          onChange={() => {}}
        >
          {options.map((option) => (
            <FormControlLabel
              key={option.id}
              value={String(option.id)}
              sx={{ cursor: "default" }}
              control={<Radio readOnly disableRipple />}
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
        </RadioGroup>
      </FormControl>
    </QuestionCard>
  );
}
