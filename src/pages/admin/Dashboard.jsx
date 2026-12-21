import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
} from "@mui/material";
import {
  WifiTethering,
  Groups,
  FilterAlt,
  RocketLaunch,
  Assessment,
  Settings,
  //   HelpOutline,
  Search,
  Notifications,
  Menu as MenuIcon,
  Close,
  ExpandMore,
  FileDownload,
  Share,
  People,
  Visibility,
  ExitToApp,
  AccountCircle,
  Tune,
  CreditCard,
  Timer,
  TrendingUp,
  TrendingDown,
  Language,
  Link as LinkIcon,
  Email,
  LinkedIn,
} from "@mui/icons-material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useState } from "react";

const Dashboard = () => {
  const [range, setRange] = useState(30);
  const stats = [
    {
      title: "Unique visitors",
      value: "48,290",
      change: "12.4%",
      icon: <People />,
      positive: true,
    },
    {
      title: "Page views",
      value: "182,416",
      change: "8.1%",
      icon: <Visibility />,
      positive: true,
    },
    {
      title: "Bounce rate",
      value: "38.6%",
      change: "2.1 pts",
      icon: <ExitToApp />,
      positive: true,
    },
    {
      title: "Average visit",
      value: "3m 42s",
      change: "14s",
      icon: <Timer />,
      positive: true,
    },
  ];

  const sources = [
    { name: "Google", value: 18420, percent: 100, icon: <Language /> },
    { name: "Direct", value: 12106, percent: 66, icon: <LinkIcon /> },
    { name: "Newsletter", value: 7934, percent: 43, icon: <Email /> },
    { name: "LinkedIn", value: 5212, percent: 28, icon: <LinkedIn /> },
    { name: "Product Hunt", value: 2876, percent: 16, icon: <RocketLaunch /> },
    { name: "Other", value: 1742, percent: 10, icon: <Language /> },
  ];

  const pages = [
    {
      page: "/",
      visitors: "18,240",
      views: "31,904",
      bounce: "41%",
      change: "8.2%",
      up: true,
    },
    {
      page: "/pricing",
      visitors: "9,816",
      views: "14,207",
      bounce: "33%",
      change: "21.4%",
      up: true,
    },
    {
      page: "/blog/design-tokens-in-2026",
      visitors: "6,431",
      views: "7,102",
      bounce: "62%",
      change: "48.9%",
      up: true,
    },
    {
      page: "/docs/getting-started",
      visitors: "4,920",
      views: "11,388",
      bounce: "28%",
      change: "3.1%",
      up: false,
    },
    {
      page: "/changelog",
      visitors: "2,104",
      views: "2,786",
      bounce: "45%",
      change: "5.6%",
      up: true,
    },
  ];
  const chartData = {
    7: [
      { date: "Tue", visitors: 1958, previous: 1691 },
      { date: "Wed", visitors: 1686, previous: 1586 },
      { date: "Thu", visitors: 1882, previous: 1790 },
      { date: "Fri", visitors: 1858, previous: 1770 },
      { date: "Sat", visitors: 1434, previous: 1374 },
      { date: "Sun", visitors: 1472, previous: 1323 },
      { date: "Mon", visitors: 1996, previous: 1707 },
    ],
    30: [
      { date: "Sep 27", visitors: 1039, previous: 1179 },
      { date: "Sep 28", visitors: 1671, previous: 1508 },
      { date: "Sep 29", visitors: 1534, previous: 1379 },
      { date: "Sep 30", visitors: 1693, previous: 1604 },
      { date: "Oct 1", visitors: 1667, previous: 1585 },
      { date: "Oct 2", visitors: 1651, previous: 1533 },
      { date: "Oct 3", visitors: 1113, previous: 1199 },
      { date: "Oct 4", visitors: 1247, previous: 1159 },
      { date: "Oct 5", visitors: 1625, previous: 1361 },
      { date: "Oct 6", visitors: 1643, previous: 1589 },
      { date: "Oct 7", visitors: 1733, previous: 1525 },
      { date: "Oct 8", visitors: 1717, previous: 1668 },
      { date: "Oct 9", visitors: 1649, previous: 1500 },
      { date: "Oct 10", visitors: 1300, previous: 1040 },
      { date: "Oct 11", visitors: 1298, previous: 1206 },
      { date: "Oct 12", visitors: 1572, previous: 1682 },
      { date: "Oct 13", visitors: 1845, previous: 1619 },
      { date: "Oct 14", visitors: 1835, previous: 1447 },
      { date: "Oct 15", visitors: 1702, previous: 1540 },
      { date: "Oct 16", visitors: 1890, previous: 1418 },
      { date: "Oct 17", visitors: 1436, previous: 1111 },
      { date: "Oct 18", visitors: 1272, previous: 1177 },
      { date: "Oct 19", visitors: 1872, previous: 1499 },
      { date: "Oct 20", visitors: 1958, previous: 1580 },
      { date: "Oct 21", visitors: 1686, previous: 1630 },
      { date: "Oct 22", visitors: 1882, previous: 1473 },
      { date: "Oct 23", visitors: 1858, previous: 1692 },
      { date: "Oct 24", visitors: 1434, previous: 1201 },
      { date: "Oct 25", visitors: 1472, previous: 1128 },
      { date: "Oct 26", visitors: 1996, previous: 1731 },
    ],
    90: [
      { date: "Jul 28", visitors: 8774, previous: 8199 },
      { date: "Aug 4", visitors: 8955, previous: 8255 },
      { date: "Aug 11", visitors: 9103, previous: 8435 },
      { date: "Aug 18", visitors: 9380, previous: 8275 },
      { date: "Aug 25", visitors: 9521, previous: 8351 },
      { date: "Sep 1", visitors: 9927, previous: 8289 },
      { date: "Sep 8", visitors: 9912, previous: 8649 },
      { date: "Sep 15", visitors: 10053, previous: 9124 },
      { date: "Sep 22", visitors: 10898, previous: 9190 },
      { date: "Sep 29", visitors: 10678, previous: 8595 },
      { date: "Oct 6", visitors: 11253, previous: 8948 },
      { date: "Oct 13", visitors: 11573, previous: 8799 },
      { date: "Oct 20", visitors: 11613, previous: 9371 },
    ],
  };

  const selectedData = chartData[range];

  const chartSummary = {
    7: ["12,286", "9.3%"],
    30: ["48,290", "12.4%"],
    90: ["131,640", "17.0%"],
  };
  return (
    <Box
      component="main"
      sx={{
        maxWidth: 1500,
        mx: "auto",
        px: { xs: 2, sm: 3, lg: 4 },
        py: 4,
      }}
    >
      {/* Page Header */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
        // spacing={2}
      >
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            flexWrap="wrap"
          >
            <Typography variant="h4" fontWeight={700}>
              Overview
            </Typography>
            <Chip size="small" color="success" label="● 128 online now" />
          </Stack>

          <Typography variant="body2" color="text.secondary" mt={1}>
            lumora.com · Sep 27 – Oct 26, 2026 · Updated 2 min ago
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<FileDownload />}
          >
            Export
          </Button>
          <Button variant="contained" startIcon={<Share />}>
            Share report
          </Button>
        </Stack>
      </Stack>

      {/* Stats */}
      <Grid
        container
        spacing={2}
        sx={{ mt: 2, display: "flex", justifyContent: "space-around" }}
      >
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} xl={3} key={stat.title}>
            <Card variant="outlined" sx={{ height: "100%" }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between">
                  <Typography color="text.secondary" fontSize={14}>
                    {stat.title}
                  </Typography>
                  <Avatar
                    variant="rounded"
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: "action.hover",
                      color: "text.primary",
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                </Stack>

                <Typography variant="h4" fontWeight={700} mt={1}>
                  {stat.value}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={1} mt={2}>
                  <Chip
                    size="small"
                    color="success"
                    icon={stat.positive ? <TrendingUp /> : <TrendingDown />}
                    label={stat.change}
                  />
                  <Typography variant="caption" color="text.secondary">
                    vs prior 30 days
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Chart and Sources */}
      <Grid
        container
        spacing={2}
        sx={{ mt: 1, display: "flex", justifyContent: "space-around" }}
      >
        <Grid item xs={12} xl={8}>
          <Card variant="outlined" sx={{ height: "100%" }}>
            <CardContent>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                spacing={2}
              >
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Visitors
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>{chartSummary[range][0]}</b> in the last {range} days,
                    <Box component="span" color="success.main" ml={0.5}>
                      up {chartSummary[range][1]}
                    </Box>
                  </Typography>
                </Box>

                <Stack direction="row" spacing={0.5}>
                  {[7, 30, 90].map((day) => (
                    <Button
                      key={day}
                      size="small"
                      variant={range === day ? "contained" : "text"}
                      color="inherit"
                      onClick={() => setRange(day)}
                    >
                      {day} days
                    </Button>
                  ))}
                </Stack>
              </Stack>

              <Stack direction="row" spacing={2} mt={3} mb={2}>
                <Typography variant="caption">● This period</Typography>
                <Typography variant="caption" color="text.secondary">
                  ┄ Previous period
                </Typography>
              </Stack>

              <Box sx={{ width: "100%", height: 270 }}>
                <ResponsiveContainer>
                  <AreaChart data={selectedData}>
                    <defs>
                      <linearGradient
                        id="visitorGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#18181b"
                          stopOpacity={0.18}
                        />
                        <stop
                          offset="100%"
                          stopColor="#18181b"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11 }}
                      interval="preserveStartEnd"
                    />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="previous"
                      stroke="#a3a3a3"
                      strokeDasharray="5 5"
                      fill="none"
                    />
                    <Area
                      type="monotone"
                      dataKey="visitors"
                      stroke="#18181b"
                      strokeWidth={2}
                      fill="url(#visitorGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Sources */}
        <Grid item xs={12} xl={4}>
          <Card variant="outlined" sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Top sources
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Visitors by where they came from
              </Typography>

              <Stack spacing={2.3} mt={3}>
                {sources.map((source) => (
                  <Box key={source.name}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      mb={0.8}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        {source.icon}
                        <Typography fontSize={14} fontWeight={500}>
                          {source.name}
                        </Typography>
                      </Stack>
                      <Typography fontSize={14} fontWeight={600}>
                        {source.value.toLocaleString()}
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={source.percent}
                      sx={{
                        height: 7,
                        borderRadius: 5,
                        bgcolor: "action.hover",
                        "& .MuiLinearProgress-bar": {
                          bgcolor: "text.primary",
                          borderRadius: 5,
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Top Pages */}
      <Card variant="outlined" sx={{ mt: 2 }}>
        <CardContent sx={{ pb: 1 }}>
          <Typography variant="h6" fontWeight={700}>
            Top pages
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The pages visited most in the last 30 days
          </Typography>
        </CardContent>

        <TableContainer>
          <Table size="medium">
            <TableHead>
              <TableRow sx={{ bgcolor: "action.hover" }}>
                <TableCell>Page</TableCell>
                <TableCell align="right">Visitors</TableCell>
                <TableCell align="right">Views</TableCell>
                <TableCell align="right">Bounce rate</TableCell>
                <TableCell align="right">Change</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {pages.map((page) => (
                <TableRow hover key={page.page}>
                  <TableCell>
                    <Typography
                      fontFamily="monospace"
                      fontSize={13}
                      fontWeight={500}
                    >
                      {page.page}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">{page.visitors}</TableCell>
                  <TableCell align="right">{page.views}</TableCell>
                  <TableCell align="right">{page.bounce}</TableCell>
                  <TableCell align="right">
                    <Chip
                      size="small"
                      color={page.up ? "success" : "error"}
                      icon={page.up ? <TrendingUp /> : <TrendingDown />}
                      label={page.change}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default Dashboard;
