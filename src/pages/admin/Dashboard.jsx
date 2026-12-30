import { useState } from "react";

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
  Divider,
} from "@mui/material";

import {
  People,
  Visibility,
  ExitToApp,
  Timer,
  TrendingUp,
  TrendingDown,
  Language,
  Link as LinkIcon,
  Email,
  LinkedIn,
  RocketLaunch,
  FileDownload,
  Share,
} from "@mui/icons-material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [range, setRange] = useState(30);

  const stats = [
    {
      title: "Unique visitors",
      value: "48,290",
      change: "12.4%",
      icon: <People />,
      positive: true,
      color: "#6366f1",
      bg: "#eef2ff",
    },
    {
      title: "Page views",
      value: "182,416",
      change: "8.1%",
      icon: <Visibility />,
      positive: true,
      color: "#0ea5e9",
      bg: "#e0f2fe",
    },
    {
      title: "Bounce rate",
      value: "38.6%",
      change: "2.1 pts",
      icon: <ExitToApp />,
      positive: true,
      color: "#10b981",
      bg: "#d1fae5",
    },
    {
      title: "Average visit",
      value: "3m 42s",
      change: "14s",
      icon: <Timer />,
      positive: true,
      color: "#f59e0b",
      bg: "#fef3c7",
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

  const chartSummary = {
    7: ["12,286", "9.3%"],
    30: ["48,290", "12.4%"],
    90: ["131,640", "17.0%"],
  };

  const selectedData = chartData[range];

  const cardStyle = {
    height: "100%",
    borderRadius: "16px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 10px rgba(15,23,42,0.03)",
    transition: "all 0.25s ease",
    "&:hover": {
      boxShadow: "0 8px 24px rgba(15,23,42,0.07)",
      transform: "translateY(-2px)",
    },
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        
        px: { xs: 2, sm: 3, md: 4, lg: 5 },
        py: { xs: 3, md: 4 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1500,
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {/* Header */}

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          mb={4}
          sx={{
            width: "100%",
            flexWrap: "wrap",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#111827",
                  letterSpacing: "-1px",
                  fontSize: { xs: 22, sm: 32 },
                }}
              >
                Overview
              </Typography>

              <Chip
                size="small"
                label="128 online now"
                sx={{
                  bgcolor: "#dcfce7",
                  color: "#15803d",
                  fontWeight: 700,
                  borderRadius: "7px",
                }}
              />
            </Stack>

            <Typography variant="body2" sx={{ color: "#64748b", mt: 1 }}>
              lumora.com · Sep 27 – Oct 26, 2026 · Updated 2 min ago
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} sx={{ flexShrink: 0 }}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<FileDownload />}
              sx={{
                borderColor: "#e2e8f0",
                color: "#334155",
                borderRadius: "9px",
                textTransform: "none",
                fontWeight: 600,
                px: 2,
                py: 1,
              }}
            >
              Export
            </Button>

            <Button
              variant="contained"
              startIcon={<Share />}
              sx={{
                bgcolor: "#18181b",
                borderRadius: "9px",
                textTransform: "none",
                fontWeight: 600,
                px: 2,
                py: 1,
                boxShadow: "none",
                "&:hover": { bgcolor: "#333" },
              }}
            >
              Share report
            </Button>
          </Stack>
        </Stack>

        {/* Statistics */}

        <Grid
          container
          spacing={2.5}
          mb={3}
          sx={{
            width: "100%",
            flexWrap: "wrap",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} lg={3} key={stat.title}>
              <Card variant="outlined" sx={cardStyle}>
                <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography
                      sx={{
                        color: "#64748b",
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      {stat.title}
                    </Typography>

                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 42,
                        height: 42,
                        bgcolor: stat.bg,
                        color: stat.color,
                        borderRadius: "12px",
                      }}
                    >
                      {stat.icon}
                    </Avatar>
                  </Stack>

                  <Typography
                    sx={{
                      fontSize: { xs: 27, md: 30 },
                      fontWeight: 800,
                      color: "#111827",
                      mt: 2,
                      letterSpacing: "-1px",
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    mt={1.5}
                    flexWrap="wrap"
                  >
                    <Chip
                      size="small"
                      icon={stat.positive ? <TrendingUp /> : <TrendingDown />}
                      label={stat.change}
                      sx={{
                        bgcolor: "#dcfce7",
                        color: "#15803d",
                        fontWeight: 700,
                        height: 25,
                        "& .MuiChip-icon": {
                          color: "#15803d",
                        },
                      }}
                    />

                    <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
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
          spacing={2.5}
          mb={3}
          sx={{
            width: "100%",
            flexWrap: "wrap",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {/* Visitors Chart */}

          <Grid item xs={12} lg={8} >
            <Card variant="outlined" sx={{width: "650px"}}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  spacing={2}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 18,
                        fontWeight: 800,
                        color: "#111827",
                      }}
                    >
                      Visitors
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{ color: "#64748b", mt: 0.5 }}
                    >
                      <Box
                        component="span"
                        sx={{ fontWeight: 800, color: "#111827" }}
                      >
                        {chartSummary[range][0]}
                      </Box>{" "}
                      in the last {range} days,
                      <Box
                        component="span"
                        sx={{
                          color: "#16a34a",
                          fontWeight: 700,
                          ml: 0.5,
                        }}
                      >
                        up {chartSummary[range][1]}
                      </Box>
                    </Typography>
                  </Box>

                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{
                      bgcolor: "#f1f5f9",
                      p: 0.5,
                      borderRadius: "9px",
                    }}
                  >
                    {[7, 30, 90].map((day) => (
                      <Button
                        key={day}
                        size="small"
                        onClick={() => setRange(day)}
                        sx={{
                          textTransform: "none",
                          fontWeight: 700,
                          minWidth: 65,
                          borderRadius: "7px",
                          fontSize: 12,
                          color: range === day ? "#fff" : "#64748b",
                          bgcolor: range === day ? "#18181b" : "transparent",
                          "&:hover": {
                            bgcolor: range === day ? "#333" : "#e2e8f0",
                          },
                        }}
                      >
                        {day} days
                      </Button>
                    ))}
                  </Stack>
                </Stack>

                {/* Chart Legend */}

                <Stack direction="row" spacing={2.5} mt={3} mb={1}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                      sx={{
                        width: 9,
                        height: 9,
                        bgcolor: "#6366f1",
                        borderRadius: "50%",
                      }}
                    />
                    <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                      This period
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                      sx={{
                        width: 18,
                        borderTop: "2px dashed #94a3b8",
                      }}
                    />
                    <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                      Previous period
                    </Typography>
                  </Stack>
                </Stack>

                <Box sx={{ width: "100%", height: 290, mt: 2 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={selectedData}
                      margin={{
                        top: 10,
                        right: 10,
                        left: -15,
                        bottom: 0,
                      }}
                    >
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
                            stopColor="#6366f1"
                            stopOpacity={0.22}
                          />
                          <stop
                            offset="100%"
                            stopColor="#6366f1"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        stroke="#f1f5f9"
                        strokeDasharray="4 4"
                        vertical={false}
                      />

                      <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fontSize: 11,
                          fill: "#94a3b8",
                        }}
                        dy={10}
                        interval="preserveStartEnd"
                      />

                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fontSize: 11,
                          fill: "#94a3b8",
                        }}
                      />

                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
                          fontSize: 12,
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="previous"
                        stroke="#cbd5e1"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        fill="none"
                        dot={false}
                      />

                      <Area
                        type="monotone"
                        dataKey="visitors"
                        stroke="#6366f1"
                        strokeWidth={2.5}
                        fill="url(#visitorGradient)"
                        activeDot={{
                          r: 5,
                          strokeWidth: 0,
                          fill: "#6366f1",
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Top Sources */}
          <Grid item xs={12} lg={4}>
            <Card variant="outlined" sx={cardStyle}>
              <CardContent sx={{ p: 3 }}>
                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#111827",
                  }}
                >
                  Top sources
                </Typography>

                <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}>
                  Visitors by where they came from
                </Typography>

                <Divider sx={{ my: 2.5, borderColor: "#f1f5f9" }} />

                <Stack spacing={2.5}>
                  {sources.map((source, index) => (
                    <Box key={source.name}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        mb={1}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1.2}
                        >
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: "#f1f5f9",
                              color: "#64748b",
                            }}
                          >
                            {source.icon}
                          </Avatar>

                          <Typography
                            sx={{
                              fontSize: 13,
                              fontWeight: 600,
                              color: "#334155",
                            }}
                          >
                            {source.name}
                          </Typography>
                        </Stack>

                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: "#111827",
                          }}
                        >
                          {source.value.toLocaleString()}
                        </Typography>
                      </Stack>

                      <LinearProgress
                        variant="determinate"
                        value={source.percent}
                        sx={{
                          height: 7,
                          borderRadius: 10,
                          bgcolor: "#f1f5f9",
                          "& .MuiLinearProgress-bar": {
                            borderRadius: 10,
                            bgcolor: index === 0 ? "#6366f1" : "#94a3b8",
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

        <Card
          variant="outlined"
          sx={{
            ...cardStyle,
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: 3, pb: 2 }}>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 800,
                color: "#111827",
              }}
            >
              Top pages
            </Typography>

            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}>
              The pages visited most in the last 30 days
            </Typography>
          </CardContent>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 700 }}>
              <TableHead>
                <TableRow
                  sx={{
                    bgcolor: "#f8fafc",
                    "& th": {
                      color: "#64748b",
                      fontSize: 12,
                      fontWeight: 700,
                      py: 1.8,
                      borderColor: "#f1f5f9",
                      whiteSpace: "nowrap",
                    },
                  }}
                >
                  <TableCell>Page</TableCell>
                  <TableCell align="right">Visitors</TableCell>
                  <TableCell align="right">Views</TableCell>
                  <TableCell align="right">Bounce rate</TableCell>
                  <TableCell align="right">Change</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {pages.map((page) => (
                  <TableRow
                    hover
                    key={page.page}
                    sx={{
                      "& td": {
                        py: 2,
                        borderColor: "#f1f5f9",
                      },
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell>
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#334155",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {page.page}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                        {page.visitors}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Typography sx={{ fontSize: 13, color: "#475569" }}>
                        {page.views}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Typography sx={{ fontSize: 13, color: "#475569" }}>
                        {page.bounce}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Chip
                        size="small"
                        icon={page.up ? <TrendingUp /> : <TrendingDown />}
                        label={page.change}
                        sx={{
                          height: 26,
                          fontSize: 11,
                          fontWeight: 700,
                          bgcolor: page.up ? "#dcfce7" : "#fee2e2",
                          color: page.up ? "#15803d" : "#dc2626",
                          "& .MuiChip-icon": {
                            color: "inherit",
                          },
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Box>
    </Box>
  );
};

export default Dashboard;
