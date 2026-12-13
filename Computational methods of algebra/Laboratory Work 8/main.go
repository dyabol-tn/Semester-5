package main

import (
	"fmt"
	"math"
	"os"
)

func ReadMatrixFromTxt(filename string) (int, [][]float64, error) {
	file, err := os.Open(filename)
	if err != nil {
		return 0, nil, err
	}
	defer file.Close()

	var n int
	_, err = fmt.Fscan(file, &n)
	if err != nil {
		return 0, nil, err
	}

	A := make([][]float64, n)

	for i := 0; i < n; i++ {
		A[i] = make([]float64, n)
		for j := 0; j < n; j++ {
			fmt.Fscan(file, &A[i][j])
		}
	}
	return n, A, nil
}

func CopyMatrix(A [][]float64) [][]float64 {
	n := len(A)
	copied := make([][]float64, n)
	for i := 0; i < n; i++ {
		copied[i] = make([]float64, n)
		copy(copied[i], A[i])
	}
	return copied
}

func CopyFreeValuesVector(f []float64) []float64 {
	copied := make([]float64, len(f))
	copy(copied, f)
	return copied
}

func TransposeMatrix(A [][]float64, n int) [][]float64 {
	At := make([][]float64, n)
	for i := 0; i < n; i++ {
		At[i] = make([]float64, n)
		for j := 0; j < n; j++ {
			At[i][j] = A[j][i]
		}
	}
	return At
}

func MultiplyMatrices(A [][]float64, B [][]float64, n int) [][]float64 {
	C := make([][]float64, n)
	for i := 0; i < n; i++ {
		C[i] = make([]float64, n)
		for j := 0; j < n; j++ {
			for k := 0; k < n; k++ {
				C[i][j] += A[i][k] * B[k][j]
			}
		}
	}
	return C
}

func MultiplyMatrixAndVector(A [][]float64, v []float64, n int) []float64 {
	res := make([]float64, n)
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			res[i] += A[i][j] * v[j]
		}
	}
	return res
}

func DotProduct(u, v []float64, n int) float64 {
	sum := 0.0
	for i := 0; i < n; i++ {
		sum += u[i] * v[i]
	}
	return sum
}

func VectorNorm(v []float64, n int) float64 {
	return math.Sqrt(DotProduct(v, v, n))
}

func NormalizeVector(y []float64, n int) []float64 {
	z := make([]float64, n)
	norm := VectorNorm(y, n)
	if norm == 0 {
		return z
	}
	for i := 0; i < n; i++ {
		z[i] = y[i] / norm
	}
	return z
}

func PowerMethodMax(AtA [][]float64, n int, eps float64, maxIter int) (float64, []float64, int) {
	y := make([]float64, n)
	for i := 0; i < n; i++ {
		y[i] = 1.0
	}
	z := NormalizeVector(y, n)

	lambdaPrev := 0.0
	lambdaCurr := 0.0
	iter := 0

	for k := 1; k <= maxIter; k++ {
		iter = k
		yNext := MultiplyMatrixAndVector(AtA, z, n)
		lambdaCurr = DotProduct(yNext, z, n) / DotProduct(z, z, n)
		z = NormalizeVector(yNext, n)
		if k > 1 && math.Abs(lambdaCurr-lambdaPrev) <= eps {
			break
		}
		lambdaPrev = lambdaCurr
	}
	return lambdaCurr, z, iter
}

func PrintEigenResult(label string, lam float64, x []float64, M [][]float64, n int, iter int) {
	Mx := MultiplyMatrixAndVector(M, x, n)
	r := make([]float64, n)
	for i := 0; i < n; i++ {
		r[i] = Mx[i] - lam*x[i]
	}
	rNorm := VectorNorm(r, n)

	fmt.Printf("%s (итераций: %d) = %.5f\n", label, iter, lam)
	fmt.Print("  x = [")
	for i := 0; i < n; i++ {
		if i > 0 {
			fmt.Print(", ")
		}
		fmt.Printf("%.5f", x[i])
	}
	fmt.Println("]")
	fmt.Print("  r = [")
	for i := 0; i < n; i++ {
		if i > 0 {
			fmt.Print(", ")
		}
		fmt.Printf("%.5e", r[i])
	}
	fmt.Println("]")
	fmt.Printf("  ||r|| = %.5e\n\n", rNorm)
}

func main() {
	eps := 1e-5
	n, A, _ := ReadMatrixFromTxt("../data2.txt")
	At := TransposeMatrix(A, n)
	AtA := MultiplyMatrices(At, A, n)
	lamMax, xMax, iterMax := PowerMethodMax(AtA, n, eps, 10000)
	PrintEigenResult("lambda_max", lamMax, xMax, AtA, n, iterMax)
}
