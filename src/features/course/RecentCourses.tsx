import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { useAppStore } from "@/store/useAppStore";
import { CourseCard } from "./CourseCard";

interface RecentCoursesProps {
  loading: boolean;
}

export function RecentCourses({ loading }: RecentCoursesProps) {
  const recentCourseList = useAppStore((s) => s.recentCourseList);
  const setSelectedCourse = useAppStore((s) => s.setSelectedCourse);

  if (loading) {
    return (
      <Box sx={{ py: 4 }}>
        <Skeleton width={120} height={28} sx={{ mb: 2 }} />
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {[1, 2, 3].map((n) => (
            <Skeleton key={n} variant="rounded" width={300} height={92} />
          ))}
        </Box>
      </Box>
    );
  }

  return (
    <>
      <Typography sx={{ px: 1.5, pt: 2, fontWeight: 600 }}>最近查看</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap" }}>
        {recentCourseList.map((course) => (
          <CourseCard
            key={course.id}
            width={300}
            course={course}
            onClick={setSelectedCourse}
          />
        ))}
      </Box>
    </>
  );
}
