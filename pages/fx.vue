<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});
useHead({
  title: 'FX - SendMonee',
});

// Chart
import { defineComponent, reactive } from "vue";
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement, Filler } from "chart.js";
import { Chart } from "vue-chartjs";

// Register necessary components for Chart.js
ChartJS.register(Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement, Filler);


// Chart Data
const chartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    {
      label: "Rates",
      data: [2500, 2300, 2700, 2200, 2400, 2600, 2300, 2100, 1900, 1800, 1700, 1500],
      borderColor: "#016D77", // Line color
      backgroundColor: "#eff6f7", // Semi-transparent fill for the line
      fill: true, // Fill area below the line
      tension: 0.4, // Smooth the curve
      pointRadius: 0, // Hide points
      borderWidth: 2, // Match line thickness
    },
  ],
};

// Chart Options
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false, // Hide legend
    },
    tooltip: {
      enabled: true,
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: "Month",
        font: { size: 14 },
        color: "#666",
      },
      grid: {
        display: false, // Match the minimal grid lines
      },
    },
    y: {
      title: {
        display: true,
        text: "Rates",
        font: { size: 14 },
        color: "#666",
      },
      ticks: {
        stepSize: 500, // Match y-axis intervals
        color: "#666",
      },
      grid: {
        color: "transparent", // Subtle grid lines
      },
      beginAtZero: true,
    },
  },
};
</script>

<template>
  <div class="bg-white page-wrapper px-4 py-5 mt-3">
    <div class="w-100 d-flex mb-5">
      <h4 class="fw-semibold my-auto">FX</h4>
    </div>

    <section class="w-100 mb-5">
      <div class="row">
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <div class="w-100 d-flex mb-3">
              <small>USD/NGN</small>
              <button class="btn p-0 ms-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
            <div class="w-100 d-flex">
              <div class="mt-auto">
                <h4 class="fw-semibold">₦1,420</h4>
                <p class="mb-0 text-muted">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10.0013 15.8327V4.16602M10.0013 4.16602L4.16797 9.99935M10.0013 4.16602L15.8346 9.99935" stroke="#12B76A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <small><span class="text-success">0.5%</span> vs yesterday</small>
                </p>
              </div>
              <div class="ms-auto ps-3">
                <svg style="max-width:100%;" xmlns="http://www.w3.org/2000/svg" width="131" height="66" viewBox="0 0 131 66" fill="none">
                  <path d="M129.332 1C108.536 2.73299 107.248 44.2218 86.6654 49C69.6922 52.9402 61.0975 30.5738 43.9987 33C25.4524 35.6316 19.5175 58.9382 1.33203 65H129.332V1Z" fill="#ECFDF3"/>
                  <path d="M129.332 1C108.536 2.73299 107.248 44.2218 86.6654 49C69.6922 52.9402 61.0975 30.5738 43.9987 33C25.4524 35.6316 19.5175 58.9382 1.33203 65H129.332V1Z" fill="url(#paint0_linear_1212_20171)"/>
                  <path d="M1.33203 65C19.5175 58.9382 25.4524 35.6316 43.9987 33C61.0975 30.5738 69.6922 52.9402 86.6654 49C107.248 44.2218 108.536 2.73299 129.332 1" stroke="#12B76A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <defs>
                    <linearGradient id="paint0_linear_1212_20171" x1="65.332" y1="1" x2="65.332" y2="65" gradientUnits="userSpaceOnUse">
                      <stop offset="0.641167" stop-color="white" stop-opacity="0"/>
                      <stop offset="1" stop-color="white"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <div class="w-100 d-flex mb-3">
              <small>CAD/NGN</small>
              <button class="btn p-0 ms-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
            <div class="w-100 d-flex">
              <div class="mt-auto">
                <h4 class="fw-semibold">₦1,210</h4>
                <p class="mb-0 text-muted">
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                    <path d="M10.3333 4.16602V15.8327M10.3333 15.8327L16.1667 9.99935M10.3333 15.8327L4.5 9.99935" stroke="#F04438" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <small><span class="text-danger">0.1%</span> vs yesterday</small>
                </p>
              </div>
              <div class="ms-auto ps-3">
                <svg style="max-width:100%;" xmlns="http://www.w3.org/2000/svg" width="131" height="66" viewBox="0 0 131 66" fill="none">
                  <path d="M1.66406 1C22.46 2.73299 23.7478 44.2218 44.3307 49C61.3038 52.9402 69.8985 30.5738 86.9974 33C105.544 35.6316 111.479 58.9382 129.664 65H1.66406V1Z" fill="#FEF3F2"/>
                  <path d="M1.66406 1C22.46 2.73299 23.7478 44.2218 44.3307 49C61.3038 52.9402 69.8985 30.5738 86.9974 33C105.544 35.6316 111.479 58.9382 129.664 65H1.66406V1Z" fill="url(#paint0_linear_1212_20182)"/>
                  <path d="M129.664 65C111.479 58.9382 105.544 35.6316 86.9974 33C69.8985 30.5738 61.3038 52.9402 44.3307 49C23.7478 44.2218 22.46 2.73299 1.66406 1" stroke="#F04438" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <defs>
                    <linearGradient id="paint0_linear_1212_20182" x1="65.6641" y1="1" x2="65.6641" y2="65" gradientUnits="userSpaceOnUse">
                      <stop offset="0.641167" stop-color="white" stop-opacity="0"/>
                      <stop offset="1" stop-color="white"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <div class="w-100 d-flex mb-3">
              <small>CAD/NGN</small>
              <button class="btn p-0 ms-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
            <div class="w-100 d-flex">
              <div class="mt-auto">
                <h4 class="fw-semibold">₦1,210</h4>
                <p class="mb-0 text-muted">
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                    <path d="M10.3333 4.16602V15.8327M10.3333 15.8327L16.1667 9.99935M10.3333 15.8327L4.5 9.99935" stroke="#F04438" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <small><span class="text-danger">0.1%</span> vs yesterday</small>
                </p>
              </div>
              <div class="ms-auto ps-3">
                <svg style="max-width:100%;" xmlns="http://www.w3.org/2000/svg" width="131" height="66" viewBox="0 0 131 66" fill="none">
                  <path d="M1.66406 1C22.46 2.73299 23.7478 44.2218 44.3307 49C61.3038 52.9402 69.8985 30.5738 86.9974 33C105.544 35.6316 111.479 58.9382 129.664 65H1.66406V1Z" fill="#FEF3F2"/>
                  <path d="M1.66406 1C22.46 2.73299 23.7478 44.2218 44.3307 49C61.3038 52.9402 69.8985 30.5738 86.9974 33C105.544 35.6316 111.479 58.9382 129.664 65H1.66406V1Z" fill="url(#paint0_linear_1212_20182)"/>
                  <path d="M129.664 65C111.479 58.9382 105.544 35.6316 86.9974 33C69.8985 30.5738 61.3038 52.9402 44.3307 49C23.7478 44.2218 22.46 2.73299 1.66406 1" stroke="#F04438" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <defs>
                    <linearGradient id="paint0_linear_1212_20182" x1="65.6641" y1="1" x2="65.6641" y2="65" gradientUnits="userSpaceOnUse">
                      <stop offset="0.641167" stop-color="white" stop-opacity="0"/>
                      <stop offset="1" stop-color="white"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div class="col-sm">
          <div class="w-100 shadow-sm border round-12 p-3">
            <div class="w-100 d-flex mb-3">
              <small>GBP/NGN</small>
              <button class="btn p-0 ms-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10.0013 10.834C10.4615 10.834 10.8346 10.4609 10.8346 10.0007C10.8346 9.54041 10.4615 9.16732 10.0013 9.16732C9.54106 9.16732 9.16797 9.54041 9.16797 10.0007C9.16797 10.4609 9.54106 10.834 10.0013 10.834Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 5.00065C10.4615 5.00065 10.8346 4.62755 10.8346 4.16732C10.8346 3.70708 10.4615 3.33398 10.0013 3.33398C9.54106 3.33398 9.16797 3.70708 9.16797 4.16732C9.16797 4.62755 9.54106 5.00065 10.0013 5.00065Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M10.0013 16.6673C10.4615 16.6673 10.8346 16.2942 10.8346 15.834C10.8346 15.3737 10.4615 15.0007 10.0013 15.0007C9.54106 15.0007 9.16797 15.3737 9.16797 15.834C9.16797 16.2942 9.54106 16.6673 10.0013 16.6673Z" stroke="#344054" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
            <div class="w-100 d-flex">
              <div class="mt-auto">
                <h4 class="fw-semibold">₦2,316</h4>
                <p class="mb-0 text-muted">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10.0013 15.8327V4.16602M10.0013 4.16602L4.16797 9.99935M10.0013 4.16602L15.8346 9.99935" stroke="#12B76A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <small><span class="text-success">0.2%</span> vs yesterday</small>
                </p>
              </div>
              <div class="ms-auto ps-3">
                <svg style="max-width:100%;" xmlns="http://www.w3.org/2000/svg" width="131" height="66" viewBox="0 0 131 66" fill="none">
                  <path d="M129.332 1C108.536 2.73299 107.248 44.2218 86.6654 49C69.6922 52.9402 61.0975 30.5738 43.9987 33C25.4524 35.6316 19.5175 58.9382 1.33203 65H129.332V1Z" fill="#ECFDF3"/>
                  <path d="M129.332 1C108.536 2.73299 107.248 44.2218 86.6654 49C69.6922 52.9402 61.0975 30.5738 43.9987 33C25.4524 35.6316 19.5175 58.9382 1.33203 65H129.332V1Z" fill="url(#paint0_linear_1212_20171)"/>
                  <path d="M1.33203 65C19.5175 58.9382 25.4524 35.6316 43.9987 33C61.0975 30.5738 69.6922 52.9402 86.6654 49C107.248 44.2218 108.536 2.73299 129.332 1" stroke="#12B76A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <defs>
                    <linearGradient id="paint0_linear_1212_20171" x1="65.332" y1="1" x2="65.332" y2="65" gradientUnits="userSpaceOnUse">
                      <stop offset="0.641167" stop-color="white" stop-opacity="0"/>
                      <stop offset="1" stop-color="white"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="w-100 mb-5">
      <div class="w-100 border shadow-sm round-12 overflow-auto">
        <table class="table small m-0 fx-table">
          <thead>
            <tr>
              <th>Currency Pair</th>
              <th>Exchange Rate</th>
              <th colspan="2">Range</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in [1,2,3,4,5]">
              <td>USD/NGN</td>
              <td>₦1600</td>
              <td>₦1590-₦1605</td>
              <td>
                <button class="btn py-2 px-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2.3954 15.0973C2.43368 14.7527 2.45283 14.5804 2.50496 14.4194C2.55121 14.2765 2.61656 14.1405 2.69923 14.0152C2.79241 13.8739 2.91499 13.7513 3.16014 13.5061L14.1654 2.5009C15.0859 1.58043 16.5782 1.58043 17.4987 2.5009C18.4192 3.42138 18.4192 4.91376 17.4987 5.83424L6.49347 16.8395C6.24832 17.0846 6.12574 17.2072 5.98444 17.3004C5.85907 17.383 5.72311 17.4484 5.58024 17.4946C5.4192 17.5468 5.24691 17.5659 4.90234 17.6042L2.08203 17.9176L2.3954 15.0973Z" stroke="#475467" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="w-100">
      <div class="w-100 d-flex mb-4">
        <ul class="nav nav-pills mp-pills">
          <li class="nav-item">
            <a href="#" class="nav-link active">12 months</a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link">30 days</a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link">7 days</a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link d-flex">
              <img src="/public/img/flags/US.png" width="14" class="my-auto" />
              <span class="px-1">USD</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </li>
        </ul>
        <ul class="nav nav-pills mp-pills ms-auto">
          <li class="nav-item ms-auto">
            <a href="#" class="nav-link d-flex">
              <img src="/public/img/flags/NG.png" width="14" class="my-auto" />
              <span class="px-1">NGN</span>
              <svg class="my-auto" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="#667085" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </li>
        </ul>
      </div>
      <div class="w-100">
        <Chart
          :data="chartData"
          :options="chartOptions"
          :chart-id="'line-chart'"
          :type="'line'"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.fx-table td:first-child, .fx-table th:first-child {
  padding-left: 25px;
}
.fx-table td, .fx-table th {
  color: #475467;
}
.fx-table td:first-child {
  color: #101828;
}
.fx-table tr:nth-child(even) td, .fx-table tr:nth-child(odd) th {
  background-color: #F9FAFB;
}

.mp-pills {
  border: 1px solid #D0D5DD;
  border-radius: 8px;
  overflow: auto;
}
.mp-pills .nav-link {
  background-color: #FFF;
  color: #344054;
  border-radius: 0;
}
.mp-pills .nav-item:not(:last-child) .nav-link { border-right:1px solid #D0D5DD!important; }
.mp-pills .nav-link.active {background-color: var(--thm-light);}
</style>