import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import HTML from "@/components/HTML";

export default function Homework({
  mocPaperDto,
}: {
  mocPaperDto: MocPaperDto;
}) {
  const list = mocPaperDto.subjectiveQList ?? [];
  const offset = (mocPaperDto.objectiveQList ?? []).length;

  return (
    <Box>
      {list.map((subjectiveQ, idx) => {
        const judges = subjectiveQ.judgeDtos ?? [];
        return (
          <Box
            key={subjectiveQ.id}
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
                  theme.palette.mode === "dark"
                    ? "primaryDark.700"
                    : "grey.100",
                "@media (hover: none)": {
                  bgcolor: "transparent",
                },
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
              <Chip
                label={`${offset + idx + 1}. 主观题`}
                size="small"
                color="primary"
                variant="outlined"
              />
              {subjectiveQ.score != null && (
                <Typography variant="caption" color="text.secondary">
                  {subjectiveQ.score} 分
                </Typography>
              )}
            </Box>
            <Typography
              color="text.primary"
              variant="h6"
              fontWeight="bold"
              component="div"
            >
              <HTML html={subjectiveQ.title} />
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
                评分标准 / 参考答案
              </Typography>
              {judges.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  暂无参考答案
                </Typography>
              ) : (
                judges.map((judgeDto) => (
                  <Box key={judgeDto.id} sx={{ mb: 0.75 }}>
                    <HTML html={judgeDto.msg} />
                  </Box>
                ))
              )}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
