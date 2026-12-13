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

func DanilevskyMethod(AtA_orig [][]float64, n int) ([][]float64, []float64, [][]float64) {
	AtA := CopyMatrix(AtA_orig)
	S := make([][]float64, n)
	for i := 0; i < n; i++ {
		S[i] = make([]float64, n)
		S[i][i] = 1.0
	}

	for k := n - 2; k >= 0; k-- {
		M := make([][]float64, n)
		MInv := make([][]float64, n)
		for i := 0; i < n; i++ {
			M[i] = make([]float64, n)
			MInv[i] = make([]float64, n)
			M[i][i] = 1.0
			MInv[i][i] = 1.0
		}

		for j := 0; j < n; j++ {
			if j != k {
				M[k][j] = -AtA[k+1][j] / AtA[k+1][k]
			} else {
				M[k][j] = 1.0 / AtA[k+1][k]
			}
			MInv[k][j] = AtA[k+1][j]
		}
		B := MultiplyMatrices(AtA, M, n)
		AtA = MultiplyMatrices(MInv, B, n)
		S = MultiplyMatrices(S, M, n)
	}

	Phi := AtA
	p := make([]float64, n)
	copy(p, Phi[0])
	return Phi, p, S
}

func MaxNotDiagElement(AtA [][]float64, n int) (int, int, float64) {
	p, q := 0, 1
	maxVal := math.Abs(AtA[0][1])
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			absVal := math.Abs(AtA[i][j])
			if absVal > maxVal {
				maxVal = absVal
				p, q = i, j
			}
		}
	}
	return p, q, maxVal
}

func NotDiagSum(M [][]float64, n int) float64 {
	t := 0.0
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if i != j {
				t += M[i][j] * M[i][j]
			}
		}
	}
	return t
}

func CalcCosSin(akl, akk, all float64) (float64, float64) {
	tg2phi := 2.0 * akl / (akk - all)
	cos2phi := 1.0 / math.Sqrt(1.0+tg2phi*tg2phi)
	cos := math.Sqrt(0.5 * (1.0 + cos2phi))
	sin := math.Sqrt(0.5 * (1.0 - cos2phi))

	if akl*(akk-all) < 0 {
		sin = -sin
	}
	return cos, sin
}

func RotationMethod(AtA_orig [][]float64, n int, eps float64, maxIter int) ([]float64, [][]float64, float64, int) {
	AtA := CopyMatrix(AtA_orig)
	Q := make([][]float64, n)
	for i := 0; i < n; i++ {
		Q[i] = make([]float64, n)
		Q[i][i] = 1.0
	}

	iter := 0
	tVal := NotDiagSum(AtA, n)

	for iter < maxIter && tVal > eps {
		k, l, maxAbs := MaxNotDiagElement(AtA, n)
		if maxAbs == 0.0 {
			break
		}
		cos, sin := CalcCosSin(AtA[k][l], AtA[k][k], AtA[l][l])
		B := CopyMatrix(AtA)

		for i := 0; i < n; i++ {
			aik := AtA[i][k]
			ail := AtA[i][l]
			B[i][k] = aik*cos + ail*sin
			B[i][l] = -aik*sin + ail*cos
		}

		AtA = CopyMatrix(B)
		for j := 0; j < n; j++ {
			bkj := B[k][j]
			blj := B[l][j]
			AtA[k][j] = bkj*cos + blj*sin
			AtA[l][j] = -bkj*sin + blj*cos
		}

		for i := 0; i < n; i++ {
			qik := Q[i][k]
			qil := Q[i][l]
			Q[i][k] = qik*cos + qil*sin
			Q[i][l] = -qik*sin + qil*cos
		}

		tVal = NotDiagSum(AtA, n)
		iter++
	}

	lambdas := make([]float64, n)
	for i := 0; i < n; i++ {
		lambdas[i] = AtA[i][i]
	}

	return lambdas, Q, tVal, iter
}

func EvaluatePolynomial(p []float64, lambda float64) float64 {
	res := 1.0
	for i := 0; i < len(p); i++ {
		res = res*lambda - p[i]
	}
	return res
}

func BuildYVector(lambda float64, n int) []float64 {
	y := make([]float64, n)
	pw := 1.0
	for i := n - 1; i >= 0; i-- {
		y[i] = pw
		pw *= lambda
	}
	return y
}

func main() {
	eps := 1e-5
	n, A, _ := ReadMatrixFromTxt("../data2.txt")
	At := TransposeMatrix(A, n)
	AtA := MultiplyMatrices(At, A, n)

	_, p, S := DanilevskyMethod(AtA, n)
	fmt.Printf("Коэффициенты характеристического многочлена: %.5f", p)
	fmt.Println()

	lambdas, _, _, _ := RotationMethod(AtA, n, eps, 10000)

	for i := 0; i < n; i++ {
		lam := lambdas[i]
		y := BuildYVector(lam, n)
		x := MultiplyMatrixAndVector(S, y, n)

		phi := EvaluatePolynomial(p, lam)
		AtAx := MultiplyMatrixAndVector(AtA, x, n)

		r := make([]float64, n)
		rNorm := 0.0
		for row := 0; row < n; row++ {
			r[row] = AtAx[row] - lam*x[row]
			rNorm += r[row] * r[row]
		}
		rNorm = math.Sqrt(rNorm)

		fmt.Printf("lambda_%d = %.5f\n", i+1, lam)
		fmt.Print("  x = [")
		for k := 0; k < n; k++ {
			if k > 0 {
				fmt.Print(", ")
			}
			fmt.Printf("%.5f", x[k])
		}
		fmt.Println("]")
		fmt.Print("  r = [")
		for row := 0; row < n; row++ {
			if row > 0 {
				fmt.Print(", ")
			}
			fmt.Printf("%.5e", r[row])
		}
		fmt.Println("]")
		fmt.Printf("  phi_%d = %.5e\n", i+1, phi)
		fmt.Printf("  ||r_%d|| = %.5e\n", i+1, rNorm)
	}
	//fmt.Println(n, A)
	fmt.Println(AtA)
}
