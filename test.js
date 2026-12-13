const context = require("./answer.js");

let passed = 0;
let failed = 0;

function test(description, actual, expected) {
  if (Object.is(actual, expected)) {
    passed = passed + 1;
    console.log("PASS: " + description);
  } else {
    failed = failed + 1;
    console.log("FAIL: " + description + " | expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
  }
}

test("describeValue string", context.describeValue("hello"), "string | truthy");
test("describeValue empty string", context.describeValue(""), "string | falsy");
test("describeValue number", context.describeValue(25), "number | truthy");
test("describeValue zero", context.describeValue(0), "number | falsy");
test("describeValue boolean", context.describeValue(true), "boolean | truthy");
test("describeValue null", context.describeValue(null), "object | falsy");
test("describeValue undefined", context.describeValue(undefined), "undefined | falsy");
test("describeValue string zero", context.describeValue("0"), "string | truthy");
test("describeValue NaN", context.describeValue(NaN), "number | falsy");
test("describeValue false", context.describeValue(false), "boolean | falsy");

test("Friday", context.getDayType("Friday"), "Weekend");
test("lowercase friday", context.getDayType("friday"), "Weekend");
test("mixed-case Saturday", context.getDayType("sAtUrDaY"), "Weekend");
test("uppercase Monday", context.getDayType("MONDAY"), "Working Day");
test("Thursday", context.getDayType("Thursday"), "Working Day");
test("invalid day", context.getDayType("Bandarban"), "Invalid Day");
test("empty day", context.getDayType(""), "Invalid Day");
test("non-string day", context.getDayType(5), "Invalid Day");

test("available username", context.validateUsername("rahim123"), "Available");
test("short username", context.validateUsername("ab"), "Too Short");
test("short username with space", context.validateUsername("a b"), "Too Short");
test("four-character username", context.validateUsername("abcd"), "Available");
test("username with space", context.validateUsername("rahim islam"), "No Space Allowed");
test("middle reserved word", context.validateUsername("superadmin99"), "Reserved Word");
test("capital reserved word", context.validateUsername("Admin_Rahim"), "Reserved Word");

test("CNG 2 km minimum", context.getCngFare(2), 50);
test("CNG 1 km minimum", context.getCngFare(1), 50);
test("CNG 5 km", context.getCngFare(5), 95);
test("CNG 10 km", context.getCngFare(10), 170);
test("CNG waiting", context.getCngFare(5, false, 10), 115);
test("CNG night", context.getCngFare(5, true), 114);
test("CNG night and waiting", context.getCngFare(5, true, 10), 138);
test("CNG boundary 2 km night", context.getCngFare(2, true), 60);
test("CNG waiting only", context.getCngFare(1, false, 5), 60);

test("chase won", context.getChaseVerdict(200, 200, 12), "Won");
test("chase already won", context.getChaseVerdict(200, 205, 12), "Won");
test("chase lost", context.getChaseVerdict(200, 190, 0), "Lost");
test("chase comfortable", context.getChaseVerdict(100, 90, 12), "Need 10 runs in 12 balls | Comfortable");
test("chase tough", context.getChaseVerdict(100, 80, 12), "Need 20 runs in 12 balls | Tough");
test("chase almost impossible", context.getChaseVerdict(100, 70, 12), "Need 30 runs in 12 balls | Almost Impossible");
test("chase singular values", context.getChaseVerdict(150, 149, 1), "Need 1 runs in 1 balls | Comfortable");
test("required rate exactly 6", context.getChaseVerdict(100, 90, 10), "Need 10 runs in 10 balls | Comfortable");
test("required rate exactly 12", context.getChaseVerdict(100, 80, 10), "Need 20 runs in 10 balls | Tough");
test("required rate above 12", context.getChaseVerdict(100, 80, 9), "Need 20 runs in 9 balls | Almost Impossible");

console.log("Test results: " + passed + " passed, " + failed + " failed");

if (failed > 0) {
  process.exit(1);
}
