import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import HTML from "@/components/HTML";

interface SingleChoiceProps {
  index: number;
  question: ObjectiveQ;
}

const SingleChoice: React.FC<SingleChoiceProps> = ({ index, question }) => {
  const options = question.optionDtos ?? [];
  const correctOption = options.find((item) => item.answer);
  const typeLabel = question.type === 4 ? "判断题" : "单选题";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        p: 2,
        my: 1,
        borderRadius: 1,
        transitionProperty: "background-color",
        transitionDuration: "150ms",
        "&:hover, &:focus": {
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? "primaryDark.700" : "grey.100",
          "@media (hover: none)": {
            bgcolor: "transparent",
          },
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
        <Chip label={`${index}. ${typeLabel}`} size="small" color="primary" variant="outlined" />
        {question.score != null && (
          <Typography variant="caption" color="text.secondary">
            {question.score} 分
          </Typography>
        )}
      </Box>
      <Typography
        color="text.primary"
        variant="h6"
        fontWeight="bold"
        component="div"
        sx={{ mb: 1 }}
      >
        <HTML html={question.title} />
      </Typography>
      <FormControl>
        <RadioGroup
          value={correctOption ? String(correctOption.id) : ""}
          onChange={() => {}}
        >
          {options.map((optionDto) => (
            <FormControlLabel
              key={optionDto.id}
              value={String(optionDto.id)}
              control={<Radio readOnly />}
              label={
                <Typography
                  component="div"
                  fontWeight={optionDto.answer ? 600 : 400}
                  color={optionDto.answer ? "primary.main" : "text.primary"}
                >
                  <HTML html={optionDto.content} />
                </Typography>
              }
            />
          ))}
        </RadioGroup>
      </FormControl>
      {question.analyse && (
        <Box
          sx={{
            mt: 1.5,
            p: 1.25,
            borderRadius: 1,
            borderLeft: 3,
            borderColor: "info.main",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255,255,255,0.04)"
                : "rgba(0,127,255,0.05)",
          }}
        >
          <Typography variant="caption" color="info.main" display="block" sx={{ mb: 0.5 }}>
            解析
          </Typography>
          <Typography variant="body2" component="div" color="text.secondary">
            <HTML html={question.analyse} />
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default SingleChoice;
