  const pieChartEl = document.getElementById('all-papers-chart');
  const barChartEl = document.getElementById('yearly-papers-chart');
  const allPapersChart = echarts.init(
    pieChartEl,
    null,
    { renderer: 'svg' }
  );

  const yearlyPapersChart = echarts.init(
    barChartEl,
    null,
    { renderer: 'svg' }
  );

  const allPapersData = venues.map(({ name, value, color }) => ({
    value, name, itemStyle: { color }
  }));
  const totalPapers = venues.reduce((sum, venue) => sum + venue.value, 0);

  function buildPieOption(isMobile) {
    return {
      tooltip: {
        trigger: 'item',
        formatter: '{b}: {c} ({d}%)',
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e7ebf0',
        borderWidth: 1,
        textStyle: {
          color: '#1f2328',
          fontFamily: 'Inter, Arial, sans-serif'
        }
      },
      legend: {
        bottom: 4,
        left: 'center',
        icon: 'circle',
        itemWidth: 9,
        itemHeight: 9,
        itemGap: isMobile ? 12 : 16,
        textStyle: {
          color: '#4b5563',
          fontSize: isMobile ? 12 : 13,
          fontFamily: 'Inter, Arial, sans-serif'
        }
      },
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '40%',
          style: {
            text: String(totalPapers),
            textAlign: 'center',
            textVerticalAlign: 'middle',
            fill: '#0f172a',
            fontSize: isMobile ? 28 : 34,
            fontWeight: 800,
            fontFamily: 'Inter, Arial, sans-serif'
          }
        }
      ],
      series: [
        {
          type: 'pie',
          left: isMobile ? 16 : 24,
          right: isMobile ? 16 : 24,
          top: 30,
          bottom: 30,
          radius: isMobile ? ['50%', '72%'] : ['58%', '82%'],
          center: ['50%', '45%'],
          minAngle: 8,
          avoidLabelOverlap: true,
          itemStyle: {
            borderColor: '#ffffff',
            borderWidth: 3,
            shadowBlur: 8,
            shadowColor: 'rgba(15, 23, 42, 0.05)'
          },
          label: {
            color: '#475467',
            fontSize: isMobile ? 11 : 12,
            fontWeight: 600,
            formatter: isMobile ? '{b}\n{c}' : '{b}: {c}',
            width: isMobile ? 52 : 76,
            overflow: 'break'
          },
          labelLine: {
            length: isMobile ? 6 : 8,
            length2: isMobile ? 6 : 9,
            maxSurfaceAngle: 80,
            lineStyle: {
              color: '#cbd5e1'
            }
          },
          emphasis: {
            scale: true,
            scaleSize: 4
          },
          data: allPapersData
        }
      ]
    };
  }

  function buildYearlyBarOption(isMobile) {
    const visibleCount = isMobile ? 5 : 6;
    const totalCount = yearlyPapersData.length;
    const tickCount = 5;
    const maxPapers = yearlyPapersData.reduce((max, item) => Math.max(max, item.value), 0);
    const tickStep = Math.max(1, Math.ceil(maxPapers / (tickCount - 1)));
    const enableZoom = totalCount > visibleCount;
    const endPercent = enableZoom ? (visibleCount / totalCount) * 100 : 100;

    return {
      animationDuration: 700,
      grid: {
        left: 8,
        right: 8,
        top: 8,
        bottom: enableZoom ? 34 : 24,
        containLabel: true
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(36, 91, 146, 0.05)'
          }
        },
        formatter: function (params) {
          const item = params[0];
          return item.name + ': ' + item.value;
        },
        backgroundColor: 'rgba(255,255,255,0.98)',
        borderColor: '#e7ebf0',
        borderWidth: 1,
        textStyle: {
          color: '#1f2328',
          fontFamily: 'Inter, Arial, sans-serif'
        }
      },
      xAxis: {
        type: 'category',
        data: yearlyPapersData.map(item => item.year),
        axisLine: {
          lineStyle: {
            color: '#d7dee7'
          }
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#667085',
          fontSize: isMobile ? 10 : 11,
          margin: 10,
          fontFamily: 'Inter, Arial, sans-serif'
        }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: tickStep * (tickCount - 1),
        interval: tickStep,
        splitLine: {
          lineStyle: {
            color: '#eef2f6'
          }
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#667085',
          fontSize: isMobile ? 10 : 11,
          fontFamily: 'Inter, Arial, sans-serif'
        }
      },
      dataZoom: enableZoom
        ? [
            {
              type: 'inside',
              xAxisIndex: 0,
              filterMode: 'none',
              zoomLock: true,
              moveOnMouseMove: true,
              moveOnMouseWheel: true,
              preventDefaultMouseMove: false,
              start: 0,
              end: endPercent
            },
            {
              type: 'slider',
              xAxisIndex: 0,
              height: 14,
              bottom: 2,
              borderColor: 'transparent',
              backgroundColor: '#d1d5db',
              fillerColor: '#6b7280',
              handleSize: 14,
              handleIcon: 'path://M8.2,0.5L5.2,3.5C4.9,3.8,4.9,4.2,5.2,4.5L8.2,7.5C8.7,8,9.5,7.6,9.5,6.9V1.1C9.5,0.4,8.7,0,8.2,0.5Z',
              handleStyle: {
                color: '#9ca3af',
                borderColor: '#9ca3af',
                borderWidth: 0,
                shadowBlur: 0
              },
              moveHandleSize: 0,
              showDetail: false,
              showDataShadow: false,
              brushSelect: false,
              labelFormatter: '',
              dataBackground: {
                lineStyle: { opacity: 0 },
                areaStyle: { opacity: 0 }
              },
              selectedDataBackground: {
                lineStyle: { opacity: 0 },
                areaStyle: { opacity: 0 }
              },
              emphasis: {
                moveHandleStyle: {
                  opacity: 0
                }
              },
              start: 0,
              end: endPercent
            }
          ]
        : [],
      series: [
        {
          type: 'bar',
          data: yearlyPapersData.map(item => item.value),
          barWidth: isMobile ? 12 : 14,
          itemStyle: {
            color: '#979797',
            borderRadius: [0, 0, 0, 0]
          },
          emphasis: {
            itemStyle: {
              color: '#7f7f7f'
            }
          }
        }
      ]
    };
  }

  let compactPie, compactBar;
  function renderCharts() {
    compactPie = allPapersChart.getWidth() < 395;
    compactBar = window.innerWidth <= 768;
    allPapersChart.setOption(buildPieOption(compactPie), true);
    yearlyPapersChart.setOption(buildYearlyBarOption(compactBar), true);
  }

  function resizeCharts() {
    allPapersChart.resize();
    yearlyPapersChart.resize();
    if (compactPie !== (allPapersChart.getWidth() < 395) ||
        compactBar !== (window.innerWidth <= 768)) renderCharts();
  }

  renderCharts();

  if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(resizeCharts);

    resizeObserver.observe(pieChartEl);
    resizeObserver.observe(barChartEl);
  } else {
    let resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCharts, 120);
    });
  }
