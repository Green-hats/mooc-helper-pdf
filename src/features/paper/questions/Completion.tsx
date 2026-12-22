import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import HTML from "@/components/HTML";

interface CompletionProps {
  index: number;
  question: ObjectiveQ;
}

const Completion: React.FC<CompletionProps> = ({ index, question }) => {
  const answerHtml = (question.stdAnswer ?? "").replace(
    /##%_YZPRLFH_%##/g,
    " 或者 "
  );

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
        <Chip label={`${index}. 填空题`} size="small" color="primary" variant="outlined" />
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
      >
        <HTML html={question.title} />
      </Typography>
      <Box
        data-answer="true"
        sx={{
          mt: 1.5,
          p: 1.25,
          borderRadius: 1,
          borderLeft: 3,
          borderColor: "primary.main",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255,255,255,0.04)"
              : "rgba(0,127,255,0.05)",
        }}
      >
        <Typography variant="caption" color="primary.main" display="block" sx={{ mb: 0.5 }}>
          参考答案
        </Typography>
        <Typography component="div">
          {answerHtml ? <HTML html={answerHtml} /> : "暂无标准答案"}
        </Typography>
      </Box>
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

export default Completion;
